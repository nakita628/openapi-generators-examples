import { Hono } from 'hono'
import { postDecodeStringHandler } from '../routes'

export const decodeStringHandler = new Hono().post(
  '/DecodeString',
  postDecodeStringHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
