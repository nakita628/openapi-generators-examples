import { Hono } from 'hono'
import { postCartClearCacheJsonHandler } from '../routes'

export const cartClearCacheJsonHandler = new Hono().post(
  '/cart.clear_cache.json',
  postCartClearCacheJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
