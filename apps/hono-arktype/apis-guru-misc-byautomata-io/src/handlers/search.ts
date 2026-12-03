import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const searchHandler = new Hono().get(
  '/search',
  sValidator(
    'query',
    type({
      terms: type({
        'link?': type('string').describe(
          'Comma separated list of search terms. Ex. terms=cloud+computing,enterprise,security',
        ),
        terms: 'unknown',
      }),
      'page?': type({
        'link?': type('string').describe(
          'Results are returned in batches of approximately 15 companies. Use the page parameter to page through results.',
        ),
        page: 'unknown',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
