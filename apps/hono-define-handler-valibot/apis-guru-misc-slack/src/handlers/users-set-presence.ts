import { Hono } from 'hono'
import { postUsersSetPresenceHandler } from '../routes'

export const usersSetPresenceHandler = new Hono().post(
  '/users.setPresence',
  postUsersSetPresenceHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
