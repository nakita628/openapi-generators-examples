import { Hono } from 'hono'
import { getUsersGetPresenceHandler } from '../routes'

export const usersGetPresenceHandler = new Hono().get(
  '/users.getPresence',
  getUsersGetPresenceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
