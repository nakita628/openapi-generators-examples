import { Hono } from 'hono'
import { getGetTokenHandler, postGetTokenHandler } from '../routes'

export const getTokenHandler = new Hono()
  .get(
    '/getToken',
    getGetTokenHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/getToken',
    postGetTokenHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
