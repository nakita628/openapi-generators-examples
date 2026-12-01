import { Hono } from 'hono'
import { postCallbackHandler } from '../routes'

export const callbackHandler = new Hono().post(
  '/callback',
  postCallbackHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
