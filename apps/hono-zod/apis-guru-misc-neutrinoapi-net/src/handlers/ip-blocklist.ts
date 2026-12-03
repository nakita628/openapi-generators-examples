import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const ipBlocklistHandler = new Hono().get(
  '/ip-blocklist',
  sValidator(
    'query',
    z.object({ ip: z.string(), 'vpn-lookup': z.stringbool().default(false).exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
