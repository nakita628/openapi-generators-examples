import { Hono } from 'hono'
import { getQueryRangeHandler, postQueryRangeHandler } from '../routes'

export const queryRangeHandler = new Hono()
  .get(
    '/query_range',
    getQueryRangeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/query_range',
    postQueryRangeHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
