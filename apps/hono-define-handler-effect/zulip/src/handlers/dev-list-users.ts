import { Hono } from 'hono'
import { getDevListUsersHandler } from '../routes'

export const devListUsersHandler = new Hono().get(
  '/dev_list_users',
  getDevListUsersHandler(async (c) => { throw new Error('Not implemented') }),
)
