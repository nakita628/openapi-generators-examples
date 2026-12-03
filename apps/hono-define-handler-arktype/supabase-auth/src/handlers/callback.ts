import { Hono } from 'hono'
import { getCallbackHandler, postCallbackHandler } from '../routes'

export const callbackHandler = new Hono()
  .get(
    '/callback',
    getCallbackHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/callback',
    postCallbackHandler(async (c) => { throw new Error('Not implemented') }),
  )
