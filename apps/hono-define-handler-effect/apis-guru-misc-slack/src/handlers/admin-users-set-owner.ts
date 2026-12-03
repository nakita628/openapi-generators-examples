import { Hono } from 'hono'
import { postAdminUsersSetOwnerHandler } from '../routes'

export const adminUsersSetOwnerHandler = new Hono().post(
  '/admin.users.setOwner',
  postAdminUsersSetOwnerHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
