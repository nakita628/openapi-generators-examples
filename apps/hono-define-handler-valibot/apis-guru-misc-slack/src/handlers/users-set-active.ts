import { Hono } from 'hono'
import { postUsersSetActiveHandler } from '../routes'

export const usersSetActiveHandler = new Hono().post(
  '/users.setActive',
  postUsersSetActiveHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
