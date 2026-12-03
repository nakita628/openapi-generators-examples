import { Hono } from 'hono'
import { getCallsHandler, postCallsHandler } from '../routes'

export const callsHandler = new Hono()
  .get(
    '/calls',
    getCallsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calls',
    postCallsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
