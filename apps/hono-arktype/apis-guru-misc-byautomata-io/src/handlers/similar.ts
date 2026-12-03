import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const similarHandler = new Hono().get(
  '/similar',
  sValidator(
    'query',
    type({
      link: type({ link: type('string').describe('Any company website. Ex. apple.com') }),
      'page?': type({
        'link?': type('string').describe(
          'Results are returned in batches of approximately 10 companies. Use the page parameter to page through results.',
        ),
        page: 'unknown',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
