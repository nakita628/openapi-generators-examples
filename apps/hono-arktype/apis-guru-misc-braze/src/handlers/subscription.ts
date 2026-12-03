import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const subscriptionHandler = new Hono()
  .get(
    '/subscription/status/get',
    sValidator(
      'query',
      type({ 'subscription_group_id?': 'string', 'external_id?': 'string', 'phone?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscription/user/status',
    sValidator(
      'query',
      type({
        'external_id?': 'string',
        'limit?': 'string',
        'offset?': 'string',
        'phone?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
