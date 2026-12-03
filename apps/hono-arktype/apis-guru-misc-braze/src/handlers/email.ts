import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const emailHandler = new Hono()
  .get(
    '/email/hard_bounces',
    sValidator(
      'query',
      type({
        'start_date?': 'string',
        'end_date?': 'string',
        'limit?': 'string',
        'offset?': 'string',
        'email?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email/unsubscribes',
    sValidator(
      'query',
      type({
        'start_date?': 'string',
        'end_date?': 'string',
        'limit?': 'string',
        'offset?': 'string',
        'sort_direction?': 'string',
        'email?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
