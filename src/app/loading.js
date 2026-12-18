"use client";

// One fixed line instead of a random quote: rate pages render on every request,
// so this fallback is part of the HTML crawlers receive, and a random quote made
// that HTML different on every load.
const LOADING_LINE = "Every piece of jewelry tells a story.";

export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-black p-6">
      <div className="relative flex items-center justify-center mb-8">
        {/* Outer Ring */}
        <div className="absolute w-16 h-16 border-2 border-zinc-100 dark:border-zinc-800 rounded-full" />
        {/* Spinning Element */}
        <div className="w-16 h-16 border-t-2 border-zinc-900 dark:border-white rounded-full animate-spin" />
      </div>
      
      <div className="max-w-xs text-center space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-1000">
        <p className="text-sm uppercase tracking-[0.2em] text-zinc-400 font-medium">
          Loading Luxury
        </p>
        <p className="text-xl font-serif italic text-zinc-800 dark:text-zinc-200 leading-relaxed">
          "{LOADING_LINE}"
        </p>
      </div>
    </div>
  );
}
