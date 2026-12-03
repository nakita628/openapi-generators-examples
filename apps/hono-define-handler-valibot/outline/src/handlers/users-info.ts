import { Hono } from 'hono'
import { postUsersInfoHandler } from '../routes'

export const usersInfoHandler = new Hono().post(
  '/users.info',
  postUsersInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
