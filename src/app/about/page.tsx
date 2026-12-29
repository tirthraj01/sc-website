import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { siteConfig } from '@/data/siteConfig';

export const metadata: Metadata = {
  title: 'About Stable Channels',
  description:
    'Stable Channels is an open-source project and startup building self-custodial software for managing bitcoin volatility over the Lightning Network. Founded and led by Tony Klausing.',
  alternates: { canonical: `${siteConfig.url}/about` },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-black text-zinc-100 flex flex-col justify-between selection:bg-[#F7931A]/20 selection:text-[#F7931A]">
      <main className="py-16 md:py-24">
        <Container className="max-w-3xl">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#F7931A] hover:text-[#F7931A] hover:underline mb-10 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Stable Channels</span>
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-10">
            About Stable Channels
          </h1>
          <div className="max-w-none space-y-10 text-base text-zinc-400 leading-relaxed">
            <section>
              <h2 className="text-xl font-bold text-white mb-3">
                Stable Channels
              </h2>
              <p>
                Stable Channels is an open-source project and startup building
                self-custodial software for managing bitcoin volatility over the
                Lightning Network.
              </p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-white mb-3">
                Tony Klausing — Founder and Lead Developer
              </h2>
              <p className="mb-5">
                Tony Klausing is the founder and lead developer of Stable
                Channels. Before founding Stable Channels, he spent five years
                at JPMorgan Chase, including as a Vice President of Software
                Engineering in its digital-assets business.
              </p>
              <p>
                <span className="font-semibold text-white">LinkedIn:</span>{' '}
                <a
                  href="https://www.linkedin.com/in/tonyklausing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#F7931A] underline underline-offset-4 break-all hover:text-[#F7931A]/80 transition-colors"
                >
                  https://www.linkedin.com/in/tonyklausing
                  <ArrowUpRight
                    className="w-4 h-4 shrink-0"
                    aria-hidden="true"
                  />
                </a>
              </p>
            </section>
          </div>
        </Container>
      </main>
      <footer className="bg-gray-900 py-8 border-t border-gray-800">
        <Container className="max-w-3xl text-center text-xs text-gray-400">
          <p>
            © {siteConfig.year} {siteConfig.name}. All rights reserved.
          </p>
        </Container>
      </footer>
    </div>
  );
}
