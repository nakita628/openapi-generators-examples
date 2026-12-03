import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const usersSetPresenceHandler = new Hono().post(
  '/users.setPresence',
  tbValidator('header', Type.Object({ token: Type.String() })),
  tbValidator(
    'form',
    Type.Object({ presence: Type.String({ description: 'Either `auto` or `away`' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
