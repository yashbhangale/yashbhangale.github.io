"use client";

import { Flashlight as FlashlightIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export function Flashlight() {
  const [enabled, setEnabled] = useState(false);
  const overlay = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;

    const desktopPointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const disableWithoutPointer = () => {
      if (!desktopPointer.matches) setEnabled(false);
    };
    const moveBeam = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      overlay.current?.style.setProperty("--beam-x", `${event.clientX}px`);
      overlay.current?.style.setProperty("--beam-y", `${event.clientY}px`);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setEnabled(false);
    };

    window.addEventListener("pointermove", moveBeam, { passive: true });
    desktopPointer.addEventListener("change", disableWithoutPointer);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointermove", moveBeam);
      desktopPointer.removeEventListener("change", disableWithoutPointer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [enabled]);

  return (
    <>
      <button
        type="button"
        className="icon-button flashlight-toggle"
        aria-label="Flashlight mode"
        aria-pressed={enabled}
        title="Flashlight mode (Esc to exit)"
        onClick={() => setEnabled(!enabled)}
      >
        <FlashlightIcon size={18} aria-hidden="true" />
      </button>
      {enabled && createPortal(
        <div ref={overlay} className="flashlight-overlay" aria-hidden="true" />,
        document.body,
      )}
    </>
  );
}
