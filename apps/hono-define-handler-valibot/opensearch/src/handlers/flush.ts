import { Hono } from 'hono'
import { getFlushHandler, postFlushHandler } from '../routes'

export const flushHandler = new Hono()
  .get(
    '/_flush',
    getFlushHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_flush',
    postFlushHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
