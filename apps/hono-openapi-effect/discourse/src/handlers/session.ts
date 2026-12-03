import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const sessionHandler = new Hono().post(
  '/session/forgot_password.json',
  describeRoute({
    summary: 'Send password reset email',
    tags: ['Users'],
    operationId: 'sendPasswordResetEmail',
    responses: {
      '200': {
        description: 'success response',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({ success: Schema.String, user_found: Schema.Boolean }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['success', 'user_found'].includes(key)),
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
    'json',
    Schema.toStandardSchemaV1(
      Schema.StructWithRest(Schema.Struct({ login: Schema.String }), [
        Schema.Record(Schema.String, Schema.Unknown),
      ]).check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['login'].includes(key))),
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
