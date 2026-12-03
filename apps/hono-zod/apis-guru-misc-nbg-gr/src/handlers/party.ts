import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const partyHandler = new Hono().get(
  '/party',
  sValidator(
    'header',
    z.object({
      'x-fapi-auth-date': z.string().exactOptional(),
      'x-fapi-customer-ip-address': z.string().exactOptional(),
      'x-fapi-interaction-id': z.string().exactOptional(),
      'x-customer-user-agent': z.string().exactOptional(),
      'sandbox-id': z.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
