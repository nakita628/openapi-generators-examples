import { Hono } from 'hono'
import { getQueryBannedUsersHandler } from '../routes'

export const queryBannedUsersHandler = new Hono().get(
  '/query_banned_users',
  getQueryBannedUsersHandler(async (c) => { throw new Error('Not implemented') }),
)
