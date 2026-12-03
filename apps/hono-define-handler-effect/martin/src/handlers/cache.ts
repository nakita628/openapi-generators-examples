import { Hono } from 'hono'
import { deleteCacheSourceIdHandler } from '../routes'

export const cacheHandler = new Hono().delete(
  '/cache/:source_id',
  deleteCacheSourceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
