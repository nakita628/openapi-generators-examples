import { Hono } from 'hono'
import { postAuthLogoutHandler } from '../routes'

export const authHandler = new Hono().post(
  '/auth/logout',
  postAuthLogoutHandler(async (c) => { throw new Error('Not implemented') }),
)
