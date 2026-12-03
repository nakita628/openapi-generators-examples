import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const usersJsonHandler = new Hono().post(
  '/users.json',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
    ),
  ),
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.StructWithRest(
        Schema.Struct({
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'This param requires an api key in the request header\nor it will be ignored',
            }),
          ),
          approved: Schema.optionalKey(Schema.Boolean),
          email: Schema.String,
          external_ids: Schema.optionalKey(Schema.Struct({})),
          name: Schema.String,
          password: Schema.String,
          'user_fields[1]': Schema.optionalKey(Schema.Boolean),
          username: Schema.String,
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'active',
              'approved',
              'email',
              'external_ids',
              'name',
              'password',
              'user_fields[1]',
              'username',
            ].includes(key),
          ),
        ),
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
