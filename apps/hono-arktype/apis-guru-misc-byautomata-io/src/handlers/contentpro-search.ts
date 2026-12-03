import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const contentproSearchHandler = new Hono().get(
  '/contentpro-search',
  sValidator(
    'query',
    type({
      terms: type({
        'link?': type('string').describe(
          'Comma separated list of search terms. Ex. terms=cloud+computing,enterprise,security',
        ),
        terms: 'unknown',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
