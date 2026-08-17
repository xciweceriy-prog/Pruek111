/* =========================================================
   config.js
   Central place for app-wide settings.
   Edit the values below to point at your own Google Apps
   Script Web App and to tweak currency / theme defaults.
   ========================================================= */

const CONFIG = {
  // Fallback Google Apps Script Web App URL (see google-apps-script/Code.gs
  // + README.md for setup steps). Normally you don't need to touch this —
  // paste your webhook URL into the in-app Settings panel instead (gear
  // icon in the sidebar); it's saved to this browser's Local Storage and
  // takes priority over the value below. Leave this empty to run in pure
  // offline / Local Storage mode until a URL is entered in Settings.
  GOOGLE_SCRIPT_URL: "",

  // Default sync state used only the first time the app runs, before the
  // user has touched the Settings panel. False = Local Storage only.
  SYNC_ENABLED: false,

  APP_NAME: "Smart Finance Tracker",

  CURRENCY: {
    code: "USD",
    symbol: "$",
    locale: "en-US",
  },

  THEME: {
    default: "dark", // "dark" | "light"
    storageKey: "sft_theme",
  },

  STORAGE_KEYS: {
    transactions: "sft_transactions",
    lastSync: "sft_last_sync",
    webhookUrl: "sft_webhook_url",
    syncEnabled: "sft_sync_enabled",
  },

  CATEGORIES: {
    Income: ["Salary", "Bonus", "Freelance", "Investment", "Other"],
    Expense: [
      "Food",
      "Transport",
      "Shopping",
      "Entertainment",
      "Education",
      "Bills",
      "Other",
    ],
  },
};

// Freeze so the rest of the app can't accidentally mutate settings.
Object.freeze(CONFIG.CURRENCY);
Object.freeze(CONFIG.THEME);
Object.freeze(CONFIG.STORAGE_KEYS);
Object.freeze(CONFIG.CATEGORIES);
Object.freeze(CONFIG);
