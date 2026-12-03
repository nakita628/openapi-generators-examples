import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UserRoleSchema } from '../components'

export const usersUpdateRoleHandler = new Hono().post(
  '/users.update_role',
  sValidator(
    'json',
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the user.' }),
      role: UserRoleSchema,
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
