import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const sharedItemsWebLinksHandler = new Hono().get(
  '/shared_items#web_links',
  sValidator(
    'query',
    type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  ),
  sValidator('header', type({ 'if-none-match?': 'string', boxapi: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
