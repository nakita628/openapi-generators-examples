import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const partyHandler = new Hono().get(
  '/party',
  sValidator(
    'header',
    type({
      'x-fapi-auth-date?': 'string',
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      'x-customer-user-agent?': 'string',
      'sandbox-id': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
