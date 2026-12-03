import { Hono } from 'hono'
import { postLogoutHandler } from '../routes'

export const logoutHandler = new Hono().post(
  '/logout',
  postLogoutHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
