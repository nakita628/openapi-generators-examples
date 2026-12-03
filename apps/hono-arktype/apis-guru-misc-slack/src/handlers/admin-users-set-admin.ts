import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminUsersSetAdminHandler = new Hono().post(
  '/admin.users.setAdmin',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({
      team_id: type('string').describe('The ID (`T1234`) of the workspace.'),
      user_id: type('string').describe('The ID of the user to designate as an admin.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
