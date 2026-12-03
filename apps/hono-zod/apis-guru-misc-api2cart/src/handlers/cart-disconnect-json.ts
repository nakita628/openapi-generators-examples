import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const cartDisconnectJsonHandler = new Hono().get(
  '/cart.disconnect.json',
  sValidator('query', z.object({ delete_bridge: z.stringbool().default(false).exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
