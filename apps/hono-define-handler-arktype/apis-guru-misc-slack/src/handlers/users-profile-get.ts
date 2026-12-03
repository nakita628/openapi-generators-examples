import { Hono } from 'hono'
import { getUsersProfileGetHandler } from '../routes'

export const usersProfileGetHandler = new Hono().get(
  '/users.profile.get',
  getUsersProfileGetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
