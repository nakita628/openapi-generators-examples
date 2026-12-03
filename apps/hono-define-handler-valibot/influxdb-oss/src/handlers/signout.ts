import { Hono } from 'hono'
import { postSignoutHandler } from '../routes'

export const signoutHandler = new Hono().post(
  '/signout',
  postSignoutHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
