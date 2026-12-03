import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const groupsAddUserHandler = new Hono().post(
  '/groups.add_user',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Identifier for the group' }),
      userId: Type.String({
        format: 'uuid',
        description: 'Identifier for the user to add to the group',
      }),
      permission: Type.Optional(
        Type.Union([Type.Literal('member'), Type.Literal('admin')], {
          description:
            "The permission level for the user within the group. When omitted for a new membership this defaults to `member`, and an existing membership's permission is left unchanged.",
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
