import React from 'react'

export default function Page() {
  return (
    <main className="min-h-screen bg-yellow-50">
      <nav className="flex items-center justify-between max-w-6xl mx-auto p-4">
        <div className="text-xl font-bold text-yellow-700">Project 5</div>
        <div className="space-x-3">
          <a className="text-yellow-600">Home</a>
        </div>
      </nav>

      <section className="max-w-3xl mx-auto p-6 text-center">
        <h1 className="text-4xl font-extrabold text-yellow-800">Warm Call to Action</h1>
        <p className="mt-3 text-gray-700">Short description with an emphasized CTA.</p>
        <div className="mt-6 inline-flex gap-3">
          <button className="px-4 py-2 rounded bg-yellow-600 text-white">Primary</button>
          <button className="px-4 py-2 rounded border">Secondary</button>
        </div>
      </section>
    </main>
  )
}
