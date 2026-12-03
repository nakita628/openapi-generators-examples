import { Hono } from 'hono'
import { postMakeSubUserKeyHandler } from '../routes'

export const makeSubUserKeyHandler = new Hono().post(
  '/makeSubUserKey',
  postMakeSubUserKeyHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
