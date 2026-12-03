import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const usersJsonHandler = new Hono().post(
  '/users.json',
  describeRoute({
    summary: 'Creates a user',
    tags: ['Users'],
    operationId: 'createUser',
    responses: {
      '200': {
        description: 'user created',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    success: Schema.Boolean,
                    active: Schema.Boolean,
                    message: Schema.String,
                    user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['success', 'active', 'message', 'user_id'].includes(key),
                    ),
                  ),
                ),
              ),
            ),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
    ),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.StructWithRest(
        Schema.Struct({
          name: Schema.String,
          email: Schema.String,
          password: Schema.String,
          username: Schema.String,
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'This param requires an admin api key in the request\nheader or it will be ignored',
            }),
          ),
          approved: Schema.optionalKey(Schema.Boolean),
          user_fields: Schema.optionalKey(
            Schema.Struct({ '1': Schema.optionalKey(Schema.Boolean) }),
          ),
          external_ids: Schema.optionalKey(Schema.Struct({})),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'name',
              'email',
              'password',
              'username',
              'active',
              'approved',
              'user_fields',
              'external_ids',
            ].includes(key),
          ),
        ),
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
