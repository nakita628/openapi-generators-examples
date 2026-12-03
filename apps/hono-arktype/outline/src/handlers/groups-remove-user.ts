import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const groupsRemoveUserHandler = new Hono().post(
  '/groups.remove_user',
  sValidator(
    'json',
    type({
      id: type('string.uuid').describe('Identifier for the group'),
      userId: type('string.uuid').describe('Identifier for the user to remove from the group'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
