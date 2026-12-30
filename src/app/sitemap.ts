import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://tryangle-official.co.kr', changeFrequency: 'weekly', priority: 1 },
  ];
}
