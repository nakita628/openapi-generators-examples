import { Hono } from 'hono'
import { postAdminUsersSessionInvalidateHandler } from '../routes'

export const adminUsersSessionInvalidateHandler = new Hono().post(
  '/admin.users.session.invalidate',
  postAdminUsersSessionInvalidateHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
