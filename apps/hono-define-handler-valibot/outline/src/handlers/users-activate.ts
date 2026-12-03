import { Hono } from 'hono'
import { postUsersActivateHandler } from '../routes'

export const usersActivateHandler = new Hono().post(
  '/users.activate',
  postUsersActivateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
