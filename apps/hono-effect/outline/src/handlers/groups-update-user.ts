import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const groupsUpdateUserHandler = new Hono().post(
  '/groups.update_user',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Identifier for the group',
        }),
        userId: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Identifier for the user whose membership should be updated',
        }),
        permission: Schema.Literals(['member', 'admin']).annotate({
          description: 'The permission the user should have within the group',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
