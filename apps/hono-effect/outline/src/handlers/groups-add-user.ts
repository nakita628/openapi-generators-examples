import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const groupsAddUserHandler = new Hono().post(
  '/groups.add_user',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Identifier for the group',
        }),
        userId: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Identifier for the user to add to the group',
        }),
        permission: Schema.optionalKey(
          Schema.Literals(['member', 'admin']).annotate({
            description:
              "The permission level for the user within the group. When omitted for a new membership this defaults to `member`, and an existing membership's permission is left unchanged.",
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
