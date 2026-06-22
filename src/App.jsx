import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen w-full bg-slate-50 flex items-center justify-center p-6">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-sm text-center space-y-6">
        <h1 className="text-2xl font-bold text-slate-800">Simple Counter</h1>
        <p className="text-slate-500 text-sm">A basic React + Tailwind CSS example</p>

        <div className="text-6xl font-extrabold text-indigo-600">{count}</div>

        <div className="flex justify-center gap-3">
          {count > 0 && (
            <button
              onClick={() => setCount(count - 1)}
              className="px-4 py-2 rounded-lg bg-red-500 text-white font-medium hover:bg-red-600 transition-colors"
            >
              − Decrease
            </button>
          )}
          <button
            onClick={() => setCount(0)}
            className="px-4 py-2 rounded-lg bg-slate-200 text-slate-700 font-medium hover:bg-slate-300 transition-colors"
          >
            Reset
          </button>
          <button
            onClick={() => setCount(count + 1)}
            className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-colors"
          >
            + Increase
          </button>
        </div>
      </div>
    </div>
  );
}