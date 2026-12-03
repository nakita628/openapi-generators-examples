import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const usersSetPresenceHandler = new Hono().post(
  '/users.setPresence',
  sValidator('header', type({ token: 'string' })),
  sValidator('form', type({ presence: type('string').describe('Either `auto` or `away`') })),
  (c) => { throw new Error('Not implemented') },
)
