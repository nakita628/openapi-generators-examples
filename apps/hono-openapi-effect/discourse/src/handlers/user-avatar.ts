import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const userAvatarHandler = new Hono().post(
  '/user_avatar/:username/refresh_gravatar.json',
  describeRoute({
    summary: 'Refresh gravatar',
    tags: ['Users', 'Admin'],
    operationId: 'refreshGravatar',
    responses: {
      '200': {
        description: 'response',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    gravatar_upload_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
                    gravatar_avatar_template: Schema.NullOr(Schema.String),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['gravatar_upload_id', 'gravatar_avatar_template'].includes(key),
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
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
