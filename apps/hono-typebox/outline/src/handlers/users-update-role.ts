import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { UserRoleSchema } from '../components'

export const usersUpdateRoleHandler = new Hono().post(
  '/users.update_role',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Unique identifier for the user.' }),
      role: UserRoleSchema,
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
