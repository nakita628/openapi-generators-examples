import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions',
    sValidator(
      'query',
      type({
        broadcaster_id: 'string',
        'user_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'first?': 'string',
        'after?': 'string',
        'before?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/user',
    sValidator('query', type({ broadcaster_id: 'string', user_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
