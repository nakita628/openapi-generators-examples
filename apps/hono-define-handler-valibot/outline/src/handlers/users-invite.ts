import { Hono } from 'hono'
import { postUsersInviteHandler } from '../routes'

export const usersInviteHandler = new Hono().post(
  '/users.invite',
  postUsersInviteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
