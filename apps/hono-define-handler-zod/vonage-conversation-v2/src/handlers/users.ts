import { Hono } from 'hono'
import { getUsersHandler } from '../routes'

export const usersHandler = new Hono().get(
  '/users',
  getUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
