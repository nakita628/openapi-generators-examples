import { Hono } from 'hono'
import { getResponseHeadersHandler, postResponseHeadersHandler } from '../routes'

export const responseHeadersHandler = new Hono()
  .get(
    '/response-headers',
    getResponseHeadersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/response-headers',
    postResponseHeadersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
