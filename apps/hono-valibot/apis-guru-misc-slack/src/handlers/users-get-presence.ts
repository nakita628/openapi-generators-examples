import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const usersGetPresenceHandler = new Hono().get(
  '/users.getPresence',
  sValidator('query', v.object({ token: v.string(), user: v.optional(v.string()) })),
  (c) => { throw new Error('Not implemented') },
)
