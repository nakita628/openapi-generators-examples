import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const usersDeletePhotoHandler = new Hono().post(
  '/users.deletePhoto',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        token: Schema.String.annotate({
          description: 'Authentication token. Requires scope: `users.profile:write`',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
