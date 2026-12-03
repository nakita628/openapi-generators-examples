import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const adminUsersSetAdminHandler = new Hono().post(
  '/admin.users.setAdmin',
  tbValidator('header', Type.Object({ token: Type.String() })),
  tbValidator(
    'form',
    Type.Object({
      team_id: Type.String({ description: 'The ID (`T1234`) of the workspace.' }),
      user_id: Type.String({ description: 'The ID of the user to designate as an admin.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
