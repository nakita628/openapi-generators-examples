import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const collectionsRemoveUserHandler = new Hono().post(
  '/collections.remove_user',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Identifier for the collection',
        }),
        userId: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Identifier for the user to remove from the collection',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
