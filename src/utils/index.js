import icons from "./apps";

// Helper to safely parse localStorage JSON
function getLocalStorageArray(key, fallback) {
  if (typeof window === "undefined" || !window.localStorage) return fallback;
  try {
    const value = localStorage.getItem(key);
    if (value) {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {}
  return fallback;
}

// Ensure icons is an array
const safeIcons = Array.isArray(icons) ? icons : [];

const taskbar = getLocalStorageArray("taskbar", [
  "Settings",
  "File Explorer",
  "Browser",
  "Store",
  "Spotify",
]);

const desktop = getLocalStorageArray("desktop", [
  "My PC",
  "Resume",
  "Recycle Bin",
  "File Explorer",
  "Store",
  "Browser",
  "Github",
  "Spotify",
  "projects",
]);

const pinned = getLocalStorageArray("pinned", [
  "Browser",
  "Get Started",
  "Task Manager",
  "Mail",
  "Settings",
  "Store",
  "Resume",
  "projects",
  "Notepad",
  "Whiteboard",
  "Calculator",
  "Spotify",
  "Twitter",
  "File Explorer",
  "Terminal",
  "Github",
  "Discord",
  "Camera",
]);

const recent = getLocalStorageArray("recent", [
  "Mail",
  "Twitter",
  "Terminal",
  "Github",
  "File Explorer",
  "Spotify",
  "Edge",
]);

export const taskApps = safeIcons.filter((x) => x && x.name && taskbar.includes(x.name));

export const desktopApps = safeIcons
  .filter((x) => x && x.name && desktop.includes(x.name))
  .sort((a, b) => desktop.indexOf(a.name) - desktop.indexOf(b.name));

export const pinnedApps = safeIcons
  .filter((x) => x && x.name && pinned.includes(x.name))
  .sort((a, b) => pinned.indexOf(a.name) - pinned.indexOf(b.name));

export const recentApps = safeIcons
  .filter((x) => x && x.name && recent.includes(x.name))
  .sort((a, b) => recent.indexOf(a.name) - recent.indexOf(b.name));

export const allApps = safeIcons.filter((app) => app && app.type === "app");

export const dfApps = {
  taskbar,
  desktop,
  pinned,
  recent,
};