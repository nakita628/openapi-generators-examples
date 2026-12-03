import { Hono } from 'hono'
import { postDecodeHandler } from '../routes'

export const decodeHandler = new Hono().post(
  '/decode',
  postDecodeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
