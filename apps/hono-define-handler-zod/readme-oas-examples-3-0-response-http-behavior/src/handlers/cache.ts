import { Hono } from 'hono'
import { getCacheHandler } from '../routes'

export const cacheHandler = new Hono().get(
  '/cache',
  getCacheHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
