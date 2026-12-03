import { Hono } from 'hono'
import { postAdminUsersSetRegularHandler } from '../routes'

export const adminUsersSetRegularHandler = new Hono().post(
  '/admin.users.setRegular',
  postAdminUsersSetRegularHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
