import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const binLookupHandler = new Hono().get(
  '/bin-lookup',
  sValidator(
    'query',
    z.object({ 'bin-number': z.string(), 'customer-ip': z.string().exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
