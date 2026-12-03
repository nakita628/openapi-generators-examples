import { Hono } from 'hono'
import { postUsersDeleteHandler } from '../routes'

export const usersDeleteHandler = new Hono().post(
  '/users.delete',
  postUsersDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
