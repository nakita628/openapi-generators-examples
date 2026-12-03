import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const bestPodcastsHandler = new Hono().get(
  '/best_podcasts',
  sValidator(
    'query',
    z.object({
      genre_id: z
        .string()
        .meta({ examples: [93] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [2] })
        .exactOptional(),
      region: z
        .string()
        .default('us')
        .meta({ examples: ['us'] })
        .exactOptional(),
      publisher_region: z.string().exactOptional(),
      language: z.string().exactOptional(),
      sort: z
        .enum([
          'recent_added_first',
          'oldest_added_first',
          'recent_published_first',
          'oldest_published_first',
          'listen_score',
        ])
        .default('recent_added_first')
        .exactOptional(),
      safe_mode: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1)]),
        )
        .default(0)
        .meta({ examples: [0] })
        .exactOptional(),
    }),
  ),
  sValidator('header', z.object({ 'x-listenapi-key': z.string() })),
  (c) => { throw new Error('Not implemented') },
)
