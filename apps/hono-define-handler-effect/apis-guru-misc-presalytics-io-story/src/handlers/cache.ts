import { Hono } from 'hono'
import { postCacheHandler, getCacheNonceHandler } from '../routes'

export const cacheHandler = new Hono()
  .post(
    '/cache',
    postCacheHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cache/:nonce',
    getCacheNonceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
