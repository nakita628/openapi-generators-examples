import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const cartClearCacheJsonHandler = new Hono().post(
  '/cart.clear_cache.json',
  sValidator('query', v.object({ cache_type: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
