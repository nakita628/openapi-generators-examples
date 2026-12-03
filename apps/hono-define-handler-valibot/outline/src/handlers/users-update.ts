import { Hono } from 'hono'
import { postUsersUpdateHandler } from '../routes'

export const usersUpdateHandler = new Hono().post(
  '/users.update',
  postUsersUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
