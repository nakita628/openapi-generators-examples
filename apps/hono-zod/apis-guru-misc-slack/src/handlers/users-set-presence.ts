import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const usersSetPresenceHandler = new Hono().post(
  '/users.setPresence',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({ presence: z.string().meta({ description: 'Either `auto` or `away`' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
