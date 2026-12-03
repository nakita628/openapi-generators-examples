import { Hono } from 'hono'
import { getLogoutHandler } from '../routes'

export const logoutHandler = new Hono().get(
  '/logout',
  getLogoutHandler(async (c) => { throw new Error('Not implemented') }),
)
