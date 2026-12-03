import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const groupsRemoveUserHandler = new Hono().post(
  '/groups.remove_user',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Identifier for the group' }),
      userId: Type.String({
        format: 'uuid',
        description: 'Identifier for the user to remove from the group',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
