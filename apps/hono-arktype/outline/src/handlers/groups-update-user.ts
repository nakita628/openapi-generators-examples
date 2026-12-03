import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const groupsUpdateUserHandler = new Hono().post(
  '/groups.update_user',
  sValidator(
    'json',
    type({
      id: type('string.uuid').describe('Identifier for the group'),
      userId: type('string.uuid').describe(
        'Identifier for the user whose membership should be updated',
      ),
      permission: type("'member' | 'admin'").describe(
        'The permission the user should have within the group',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
