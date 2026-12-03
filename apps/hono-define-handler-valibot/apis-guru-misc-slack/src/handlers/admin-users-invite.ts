import { Hono } from 'hono'
import { postAdminUsersInviteHandler } from '../routes'

export const adminUsersInviteHandler = new Hono().post(
  '/admin.users.invite',
  postAdminUsersInviteHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
