import { Hono } from 'hono'
import { postUsersResendInviteHandler } from '../routes'

export const usersResendInviteHandler = new Hono().post(
  '/users.resendInvite',
  postUsersResendInviteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
