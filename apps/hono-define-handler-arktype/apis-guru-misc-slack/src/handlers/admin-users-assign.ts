import { Hono } from 'hono'
import { postAdminUsersAssignHandler } from '../routes'

export const adminUsersAssignHandler = new Hono().post(
  '/admin.users.assign',
  postAdminUsersAssignHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
