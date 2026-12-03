import { Hono } from 'hono'
import { postListStreamKeysHandler } from '../routes'

export const listStreamKeysHandler = new Hono().post(
  '/ListStreamKeys',
  postListStreamKeysHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
