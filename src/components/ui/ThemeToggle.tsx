"use client";

import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [dark, setDark] = useState<boolean | null>(null);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggleTheme() {
    const nextDark = !dark;
    document.documentElement.classList.toggle("dark", nextDark);
    setDark(nextDark);
    try {
      localStorage.setItem("theme", nextDark ? "dark" : "light");
    } catch {
      // The theme still works for this page when storage is unavailable.
    }
  }

  return (
    <button
      type="button"
      className="btn-secondary"
      aria-pressed={dark ?? false}
      disabled={dark === null}
      onClick={toggleTheme}
    >
      Dark mode: {dark === null ? "…" : dark ? "On" : "Off"}
    </button>
  );
}
