import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const usersGetPresenceHandler = new Hono().get(
  '/users.getPresence',
  sValidator('query', type({ token: 'string', 'user?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
