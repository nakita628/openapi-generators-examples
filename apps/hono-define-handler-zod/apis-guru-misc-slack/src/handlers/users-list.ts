import { Hono } from 'hono'
import { getUsersListHandler } from '../routes'

export const usersListHandler = new Hono().get(
  '/users.list',
  getUsersListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
