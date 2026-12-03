import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminUsersSetRegularHandler = new Hono().post(
  '/admin.users.setRegular',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({
      team_id: type('string').describe('The ID (`T1234`) of the workspace.'),
      user_id: type('string').describe('The ID of the user to designate as a regular user.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
