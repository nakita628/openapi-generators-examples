import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const adminUsersSetExpirationHandler = new Hono().post(
  '/admin.users.setExpiration',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        expiration_ts: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Timestamp when guest account should be disabled.' }),
        team_id: Schema.String.annotate({ description: 'The ID (`T1234`) of the workspace.' }),
        user_id: Schema.String.annotate({
          description: 'The ID of the user to set an expiration for.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
