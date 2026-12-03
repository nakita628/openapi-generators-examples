import { Hono } from 'hono'
import { getAuthorizeHandler } from '../routes'

export const authorizeHandler = new Hono().get(
  '/authorize',
  getAuthorizeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
