import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const usersGetPresenceHandler = new Hono().get(
  '/users.getPresence',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ token: Schema.String, user: Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
