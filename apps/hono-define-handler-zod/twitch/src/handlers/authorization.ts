import { Hono } from 'hono'
import { getAuthorizationUsersHandler } from '../routes'

export const authorizationHandler = new Hono().get(
  '/authorization/users',
  getAuthorizationUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
