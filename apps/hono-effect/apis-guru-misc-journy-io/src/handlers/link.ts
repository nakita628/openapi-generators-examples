import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const linkHandler = new Hono().post(
  '/link',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        deviceId: Schema.String,
        identification: Schema.StructWithRest(
          Schema.Struct({
            email: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ).annotate({ description: 'Email address of the user' }),
            ),
            userId: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Unique identifier for the user in your database',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
          .annotate({ description: 'User identification requires a userId, email or both' }),
      }).annotate({ description: 'Link web activity to user' }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
