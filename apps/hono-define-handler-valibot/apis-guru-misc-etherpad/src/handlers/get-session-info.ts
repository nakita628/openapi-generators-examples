import { Hono } from 'hono'
import { getGetSessionInfoHandler, postGetSessionInfoHandler } from '../routes'

export const getSessionInfoHandler = new Hono()
  .get(
    '/getSessionInfo',
    getGetSessionInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/getSessionInfo',
    postGetSessionInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
