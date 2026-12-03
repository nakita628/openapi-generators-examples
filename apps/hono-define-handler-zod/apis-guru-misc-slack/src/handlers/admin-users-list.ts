import { Hono } from 'hono'
import { getAdminUsersListHandler } from '../routes'

export const adminUsersListHandler = new Hono().get(
  '/admin.users.list',
  getAdminUsersListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
