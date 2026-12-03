import { Hono } from 'hono'
import { postUsersHandler } from '../routes'

export const usersHandler = new Hono().post(
  '/users',
  postUsersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
