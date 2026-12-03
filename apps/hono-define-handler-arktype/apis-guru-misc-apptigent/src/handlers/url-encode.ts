import { Hono } from 'hono'
import { postURLEncodeHandler } from '../routes'

export const urlEncodeHandler = new Hono().post(
  '/URLEncode',
  postURLEncodeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
