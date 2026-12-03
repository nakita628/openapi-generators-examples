import { Hono } from 'hono'
import { postAdminUsersSessionResetHandler } from '../routes'

export const adminUsersSessionResetHandler = new Hono().post(
  '/admin.users.session.reset',
  postAdminUsersSessionResetHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
