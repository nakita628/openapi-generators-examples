import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const adminUsersSetRegularHandler = new Hono().post(
  '/admin.users.setRegular',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        team_id: Schema.String.annotate({ description: 'The ID (`T1234`) of the workspace.' }),
        user_id: Schema.String.annotate({
          description: 'The ID of the user to designate as a regular user.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
