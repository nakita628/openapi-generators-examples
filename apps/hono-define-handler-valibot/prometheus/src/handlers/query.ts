import { Hono } from 'hono'
import { getQueryHandler, postQueryHandler } from '../routes'

export const queryHandler = new Hono()
  .get(
    '/query',
    getQueryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/query',
    postQueryHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
