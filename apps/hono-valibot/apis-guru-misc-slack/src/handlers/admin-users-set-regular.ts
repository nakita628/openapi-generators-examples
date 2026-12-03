import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminUsersSetRegularHandler = new Hono().post(
  '/admin.users.setRegular',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.object({
      team_id: v.pipe(v.string(), v.description('The ID (`T1234`) of the workspace.')),
      user_id: v.pipe(
        v.string(),
        v.description('The ID of the user to designate as a regular user.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
