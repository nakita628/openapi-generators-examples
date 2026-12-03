import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const adminUsersSetOwnerHandler = new Hono().post(
  '/admin.users.setOwner',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        team_id: Schema.String.annotate({ description: 'The ID (`T1234`) of the workspace.' }),
        user_id: Schema.String.annotate({ description: 'Id of the user to promote to owner.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
