import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const userAvatarHandler = new Hono().post(
  '/user_avatar/:username/refresh_gravatar.json',
  describeRoute({
    operationId: 'refreshGravatar',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    gravatar_avatar_template: Schema.NullOr(Schema.String),
                    gravatar_upload_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['gravatar_avatar_template', 'gravatar_upload_id'].includes(key),
                    ),
                  ),
                ),
              ),
            ),
          },
        },
        description: 'response',
      },
    },
    summary: 'Refresh gravatar',
    tags: ['Users', 'Admin'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
