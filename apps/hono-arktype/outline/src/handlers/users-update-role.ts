import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UserRoleSchema } from '../components'

export const usersUpdateRoleHandler = new Hono().post(
  '/users.update_role',
  sValidator(
    'json',
    type({
      id: type('string.uuid').describe('Unique identifier for the user.'),
      role: UserRoleSchema,
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
