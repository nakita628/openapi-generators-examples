import { Hono } from 'hono'
import { getHandler, postHandler } from '../routes'

export const rootHandler = new Hono()
  .get(
    '/',
    getHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/',
    postHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
