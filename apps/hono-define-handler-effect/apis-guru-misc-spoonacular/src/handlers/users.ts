import { Hono } from 'hono'
import { postUsersConnectHandler } from '../routes'

export const usersHandler = new Hono().post(
  '/users/connect',
  postUsersConnectHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
