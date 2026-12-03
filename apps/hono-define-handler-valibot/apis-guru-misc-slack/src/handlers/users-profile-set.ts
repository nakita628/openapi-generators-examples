import { Hono } from 'hono'
import { postUsersProfileSetHandler } from '../routes'

export const usersProfileSetHandler = new Hono().post(
  '/users.profile.set',
  postUsersProfileSetHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
