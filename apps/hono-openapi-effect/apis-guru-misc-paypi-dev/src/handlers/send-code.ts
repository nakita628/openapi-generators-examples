import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const sendCodeHandler = new Hono().post(
  '/sendCode',
  describeRoute({
    description:
      "This request send's a code to the given email address, which should be returned to check it is correct.",
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  message: Schema.optionalKey(Schema.Boolean),
                  success: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
                }),
              ),
            ),
          },
        },
        description: 'Success - Email sent',
      },
      '400': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  message: Schema.optionalKey(Schema.Boolean),
                  success: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
                }),
              ),
            ),
          },
        },
        description: 'Invalid or incorrectly formatted email given',
      },
      '401': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  message: Schema.String.pipe(
                    Schema.withDecodingDefault(
                      Effect.succeed('Authorization header value invalid'),
                    ),
                  ),
                  success: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
                }),
              ),
            ),
          },
        },
        description: 'Invalid API key',
      },
    },
    summary: 'Send verification code',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
