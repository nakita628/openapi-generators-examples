import { Hono } from 'hono'
import { getLoggedoutHandler } from '../routes'

export const loggedoutHandler = new Hono().get(
  '/loggedout',
  getLoggedoutHandler(async (c) => { throw new Error('Not implemented') }),
)
