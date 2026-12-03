import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const cartScriptDeleteJsonHandler = new Hono().delete(
  '/cart.script.delete.json',
  sValidator('query', z.object({ id: z.string(), store_id: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
