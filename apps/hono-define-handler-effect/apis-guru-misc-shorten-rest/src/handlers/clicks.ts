import { Hono } from 'hono'
import { getClicksHandler, postClicksPgHandler } from '../routes'

export const clicksHandler = new Hono()
  .get(
    '/clicks',
    getClicksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/clicks/pg',
    postClicksPgHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
