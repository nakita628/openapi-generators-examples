import { Hono } from 'hono'
import { postUsersListHandler } from '../routes'

export const usersListHandler = new Hono().post(
  '/users.list',
  postUsersListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
