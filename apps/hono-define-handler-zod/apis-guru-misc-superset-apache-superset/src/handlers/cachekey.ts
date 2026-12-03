import { Hono } from 'hono'
import { postCachekeyInvalidateHandler } from '../routes'

export const cachekeyHandler = new Hono().post(
  '/cachekey/invalidate',
  postCachekeyInvalidateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
