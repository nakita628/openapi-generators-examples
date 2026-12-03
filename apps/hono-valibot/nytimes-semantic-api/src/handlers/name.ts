import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const nameHandler = new Hono().get(
  '/name/:concept-type/:specific-concept.json',
  sValidator(
    'param',
    v.object({
      'concept-type': v.picklist(['nytd_geo', 'nytd_per', 'nytd_org', 'nytd_des']),
      'specific-concept': v.string(),
    }),
  ),
  sValidator(
    'query',
    v.object({
      fields: v.optional(
        v.picklist([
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
        ]),
      ),
      query: v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
