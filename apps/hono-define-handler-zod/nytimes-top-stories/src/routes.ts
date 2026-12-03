import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ArticleSchema = z.object({
  abstract: z.string().exactOptional(),
  byline: z.string().exactOptional(),
  created_date: z.string().exactOptional(),
  des_facet: z.array(z.string()).exactOptional(),
  geo_facet: z.array(z.string()).exactOptional(),
  item_type: z.string().exactOptional(),
  kicker: z.string().exactOptional(),
  material_type_facet: z.string().exactOptional(),
  multimedia: z
    .array(
      z.object({
        caption: z.string().exactOptional(),
        copyright: z.string().exactOptional(),
        format: z.string().exactOptional(),
        height: z.int().exactOptional(),
        subtype: z.string().exactOptional(),
        type: z.string().exactOptional(),
        url: z.string().exactOptional(),
        width: z.int().exactOptional(),
      }),
    )
    .exactOptional(),
  org_facet: z.array(z.string()).exactOptional(),
  per_facet: z.array(z.string()).exactOptional(),
  published_date: z.string().exactOptional(),
  related_urls: z
    .array(
      z.object({
        suggested_link_text: z.string().exactOptional(),
        url: z.string().exactOptional(),
      }),
    )
    .exactOptional(),
  section: z.string().exactOptional(),
  short_url: z.string().exactOptional(),
  subsection: z.string().exactOptional(),
  thumbnail_standard: z.string().exactOptional(),
  title: z.string().exactOptional(),
  updated_date: z.string().exactOptional(),
  url: z.string().exactOptional(),
})

export type Article = z.infer<typeof ArticleSchema>

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }

export const getSectionFormatHandler = defineHandler({
  param: z.object({
    section: z.enum([
      'home',
      'opinion',
      'world',
      'national',
      'politics',
      'upshot',
      'nyregion',
      'business',
      'technology',
      'science',
      'health',
      'sports',
      'arts',
      'books',
      'movies',
      'theater',
      'sundayreview',
      'fashion',
      'tmagazine',
      'food',
      'travel',
      'magazine',
      'realestate',
      'automobiles',
      'obituaries',
      'insider',
    ]),
    format: z.enum(['json', 'jsonp']),
  }),
  query: z.object({ callback: z.string().exactOptional() }),
  response: z.object({ results: z.array(ArticleSchema).exactOptional() }),
})
