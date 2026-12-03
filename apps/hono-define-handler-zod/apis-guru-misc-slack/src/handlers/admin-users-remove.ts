import { Hono } from 'hono'
import { postAdminUsersRemoveHandler } from '../routes'

export const adminUsersRemoveHandler = new Hono().post(
  '/admin.users.remove',
  postAdminUsersRemoveHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
