import { Hono } from 'hono'
import { deleteCacheKeyHandler } from '../routes'

export const cacheHandler = new Hono().delete(
  '/cache/:key',
  deleteCacheKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
