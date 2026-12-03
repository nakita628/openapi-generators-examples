import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const usersSetPresenceHandler = new Hono().post(
  '/users.setPresence',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        presence: Schema.String.annotate({ description: 'Either `auto` or `away`' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
