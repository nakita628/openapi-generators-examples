import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const cartClearCacheJsonHandler = new Hono().post(
  '/cart.clear_cache.json',
  sValidator('query', z.object({ cache_type: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
