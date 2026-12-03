import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UserRoleSchema } from '../components'

export const usersUpdateRoleHandler = new Hono().post(
  '/users.update_role',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique identifier for the user.',
        }),
        role: UserRoleSchema,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
