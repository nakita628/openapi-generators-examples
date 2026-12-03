import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const cartClearCacheJsonHandler = new Hono().post(
  '/cart.clear_cache.json',
  tbValidator('query', Type.Object({ cache_type: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
