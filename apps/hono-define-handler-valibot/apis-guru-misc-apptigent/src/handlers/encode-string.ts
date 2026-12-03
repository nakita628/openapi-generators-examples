import { Hono } from 'hono'
import { postEncodeStringHandler } from '../routes'

export const encodeStringHandler = new Hono().post(
  '/EncodeString',
  postEncodeStringHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
