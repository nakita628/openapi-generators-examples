import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const cartClearCacheJsonHandler = new Hono().post(
  '/cart.clear_cache.json',
  sValidator('query', type({ cache_type: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
