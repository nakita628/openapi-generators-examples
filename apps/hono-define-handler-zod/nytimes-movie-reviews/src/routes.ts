import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CriticSchema = z.object({
  bio: z.string().exactOptional(),
  display_name: z.string().exactOptional(),
  multimedia: z
    .object({
      resource: z
        .object({
          credit: z.string().exactOptional(),
          height: z.int().exactOptional(),
          src: z.string().exactOptional(),
          type: z.string().exactOptional(),
          width: z.int().exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  seo_name: z.string().exactOptional(),
  sort_name: z.string().exactOptional(),
  status: z.string().exactOptional(),
})

export type Critic = z.infer<typeof CriticSchema>

export const MovieSchema = z.object({
  byline: z.string().exactOptional(),
  critics_pick: z.int().exactOptional(),
  date_updated: z.string().exactOptional(),
  display_title: z.string().exactOptional(),
  headline: z.string().exactOptional(),
  link: z
    .object({
      suggested_link_text: z.string().exactOptional(),
      type: z.string().exactOptional(),
      url: z.string().exactOptional(),
    })
    .exactOptional(),
  mpaa_rating: z.string().exactOptional(),
  multimedia: z
    .object({
      resource: z
        .object({
          height: z.int().exactOptional(),
          src: z.string().exactOptional(),
          type: z.string().exactOptional(),
          width: z.int().exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  opening_date: z.string().exactOptional(),
  publication_date: z.string().exactOptional(),
  summary_short: z.string().exactOptional(),
})

export type Movie = z.infer<typeof MovieSchema>

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }

export const getCriticsResourceTypeJsonHandler = defineHandler({
  param: z.object({ 'resource-type': z.string() }),
  response: z.object({
    copyright: z.string().exactOptional(),
    num_results: z.int().exactOptional(),
    results: z.array(CriticSchema).exactOptional(),
    status: z.string().exactOptional(),
  }),
})

export const getReviewsSearchJsonHandler = defineHandler({
  query: z.object({
    query: z.string().exactOptional(),
    'critics-pick': z.enum(['Y', 'N']).exactOptional(),
    reviewer: z.string().exactOptional(),
    'publication-date': z.string().exactOptional(),
    'opening-date': z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(20)
      .exactOptional(),
    order: z.string().exactOptional(),
  }),
  response: z.object({
    copyright: z.string().exactOptional(),
    num_results: z.int().exactOptional(),
    results: z.array(MovieSchema).exactOptional(),
    status: z.string().exactOptional(),
  }),
})

export const getReviewsResourceTypeJsonHandler = defineHandler({
  param: z.object({ 'resource-type': z.enum(['all', 'picks']) }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(20)
      .exactOptional(),
    order: z
      .enum(['by-title', 'by-publication-date', 'by-opening-date'])
      .default('by-publication-date')
      .exactOptional(),
  }),
  response: z.object({
    copyright: z.string().exactOptional(),
    num_results: z.int().exactOptional(),
    results: z.array(MovieSchema).exactOptional(),
    status: z.string().exactOptional(),
  }),
})
