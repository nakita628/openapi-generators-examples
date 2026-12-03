import { Hono } from 'hono'
import { postCallsIndexHandler, postCallsCallIdHandler } from '../routes'

export const callsHandler = new Hono()
  .post(
    '/calls/',
    postCallsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calls/:call_id',
    postCallsCallIdHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
