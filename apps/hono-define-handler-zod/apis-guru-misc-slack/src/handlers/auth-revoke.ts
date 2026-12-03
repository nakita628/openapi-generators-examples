import { Hono } from 'hono'
import { getAuthRevokeHandler } from '../routes'

export const authRevokeHandler = new Hono().get(
  '/auth.revoke',
  getAuthRevokeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
