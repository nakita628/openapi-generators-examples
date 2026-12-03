import { Hono } from 'hono'
import { getUsersMeHandler } from '../routes'

export const usersHandler = new Hono().get(
  '/users/me',
  getUsersMeHandler(async (c) => { throw new Error('Not implemented') }),
)
