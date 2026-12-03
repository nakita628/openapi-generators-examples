import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const usersActivateHandler = new Hono().post(
  '/users.activate',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique identifier for the user.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
