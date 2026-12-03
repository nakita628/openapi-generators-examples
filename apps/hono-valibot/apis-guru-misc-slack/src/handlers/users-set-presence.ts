import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const usersSetPresenceHandler = new Hono().post(
  '/users.setPresence',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.object({ presence: v.pipe(v.string(), v.description('Either `auto` or `away`')) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
