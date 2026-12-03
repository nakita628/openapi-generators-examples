import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const groupsAddUserHandler = new Hono().post(
  '/groups.add_user',
  sValidator(
    'json',
    type({
      id: type('string.uuid').describe('Identifier for the group'),
      userId: type('string.uuid').describe('Identifier for the user to add to the group'),
      'permission?': type("'member' | 'admin'").describe(
        "The permission level for the user within the group. When omitted for a new membership this defaults to `member`, and an existing membership's permission is left unchanged.",
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
