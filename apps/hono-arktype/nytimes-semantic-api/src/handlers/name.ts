import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const nameHandler = new Hono().get(
  '/name/:concept-type/:specific-concept.json',
  sValidator(
    'param',
    type({
      'concept-type': "'nytd_geo' | 'nytd_per' | 'nytd_org' | 'nytd_des'",
      'specific-concept': 'string',
    }),
  ),
  sValidator(
    'query',
    type({
      'fields?':
        "'all' | 'pages' | 'ticker_symbol' | 'links' | 'taxonomy' | 'combinations' | 'geocodes' | 'article_list' | 'scope_notes' | 'search_api_query'",
      query: 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
