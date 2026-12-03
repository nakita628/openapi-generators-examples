import { Hono } from 'hono'
import { getCacheHandler, getCacheValueHandler } from '../routes'

export const cacheHandler = new Hono()
  .get(
    '/cache',
    getCacheHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cache/:value',
    getCacheValueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
