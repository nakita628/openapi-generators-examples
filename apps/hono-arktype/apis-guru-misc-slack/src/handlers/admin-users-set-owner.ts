import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminUsersSetOwnerHandler = new Hono().post(
  '/admin.users.setOwner',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({
      team_id: type('string').describe('The ID (`T1234`) of the workspace.'),
      user_id: type('string').describe('Id of the user to promote to owner.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
