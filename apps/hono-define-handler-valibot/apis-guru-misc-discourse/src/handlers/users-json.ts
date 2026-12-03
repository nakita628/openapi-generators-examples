import { Hono } from 'hono'
import { postUsersJsonHandler } from '../routes'

export const usersJsonHandler = new Hono().post(
  '/users.json',
  postUsersJsonHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
