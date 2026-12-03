import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const groupsRemoveUserHandler = new Hono().post(
  '/groups.remove_user',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Identifier for the group',
        }),
        userId: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Identifier for the user to remove from the group',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
