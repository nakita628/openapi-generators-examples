import { Hono } from 'hono'
import { postAdminUsersSetExpirationHandler } from '../routes'

export const adminUsersSetExpirationHandler = new Hono().post(
  '/admin.users.setExpiration',
  postAdminUsersSetExpirationHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
