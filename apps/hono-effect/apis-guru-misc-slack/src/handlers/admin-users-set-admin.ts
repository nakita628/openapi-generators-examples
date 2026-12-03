import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const adminUsersSetAdminHandler = new Hono().post(
  '/admin.users.setAdmin',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        team_id: Schema.String.annotate({ description: 'The ID (`T1234`) of the workspace.' }),
        user_id: Schema.String.annotate({
          description: 'The ID of the user to designate as an admin.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
