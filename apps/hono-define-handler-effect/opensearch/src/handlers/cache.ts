import { Hono } from 'hono'
import { postCacheClearHandler } from '../routes'

export const cacheHandler = new Hono().post(
  '/_cache/clear',
  postCacheClearHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
