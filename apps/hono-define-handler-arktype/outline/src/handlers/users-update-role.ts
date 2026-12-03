import { Hono } from 'hono'
import { postUsersUpdateRoleHandler } from '../routes'

export const usersUpdateRoleHandler = new Hono().post(
  '/users.update_role',
  postUsersUpdateRoleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
