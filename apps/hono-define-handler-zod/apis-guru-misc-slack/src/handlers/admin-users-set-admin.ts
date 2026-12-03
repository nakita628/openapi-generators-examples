import { Hono } from 'hono'
import { postAdminUsersSetAdminHandler } from '../routes'

export const adminUsersSetAdminHandler = new Hono().post(
  '/admin.users.setAdmin',
  postAdminUsersSetAdminHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
