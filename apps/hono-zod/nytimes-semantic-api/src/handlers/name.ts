import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const nameHandler = new Hono().get(
  '/name/:concept-type/:specific-concept.json',
  sValidator(
    'param',
    z.object({
      'concept-type': z.enum(['nytd_geo', 'nytd_per', 'nytd_org', 'nytd_des']),
      'specific-concept': z.string(),
    }),
  ),
  sValidator(
    'query',
    z.object({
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
      query: z.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
