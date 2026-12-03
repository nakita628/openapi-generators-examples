import { Hono } from 'hono'
import { getUsersUserIdIndexHandler } from '../routes'

export const usersHandler = new Hono().get(
  '/users/:user_id/',
  getUsersUserIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
