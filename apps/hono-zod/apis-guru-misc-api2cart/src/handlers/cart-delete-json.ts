import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const cartDeleteJsonHandler = new Hono().delete(
  '/cart.delete.json',
  sValidator('query', z.object({ delete_bridge: z.stringbool().default(true).exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
