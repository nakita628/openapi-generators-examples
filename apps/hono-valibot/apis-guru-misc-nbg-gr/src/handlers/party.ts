import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const partyHandler = new Hono().get(
  '/party',
  sValidator(
    'header',
    v.object({
      'x-fapi-auth-date': v.optional(v.string()),
      'x-fapi-customer-ip-address': v.optional(v.string()),
      'x-fapi-interaction-id': v.optional(v.string()),
      'x-customer-user-agent': v.optional(v.string()),
      'sandbox-id': v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
