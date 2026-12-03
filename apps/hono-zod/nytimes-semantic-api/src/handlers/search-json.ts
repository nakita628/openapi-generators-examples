import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const searchJsonHandler = new Hono().get(
  '/search.json',
  sValidator(
    'query',
    z.object({
      query: z.string(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      fields: z
        .enum([
          'all',
          'pages',
          'ticker_symbol',
          'links',
          'taxonomy',
          'combinations',
          'geocodes',
          'article_list',
          'scope_notes',
          'search_api_query',
        ])
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
