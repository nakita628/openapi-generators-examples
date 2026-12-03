import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const groupsUpdateUserHandler = new Hono().post(
  '/groups.update_user',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Identifier for the group' }),
      userId: Type.String({
        format: 'uuid',
        description: 'Identifier for the user whose membership should be updated',
      }),
      permission: Type.Union([Type.Literal('member'), Type.Literal('admin')], {
        description: 'The permission the user should have within the group',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
