import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const usersGetPresenceHandler = new Hono().get(
  '/users.getPresence',
  sValidator('query', z.object({ token: z.string(), user: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
