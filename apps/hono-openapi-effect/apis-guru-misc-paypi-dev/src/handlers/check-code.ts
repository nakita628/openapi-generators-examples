import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const checkCodeHandler = new Hono().post(
  '/checkCode',
  describeRoute({
    description:
      "Checks the user's emailed code is valid. \nIf this returns success=true, you can safely assume the user you are interacting with is the owner of that email address.\n",
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              'Invalid Code': { value: { message: 'Given code is not valid', success: false } },
              Success: { value: { message: 'email successfully verified', success: true } },
            },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  message: Schema.optionalKey(Schema.String),
                  success: Schema.optionalKey(Schema.Boolean),
                }),
              ),
            ),
          },
        },
        description:
          'If success is true, the user has given the correct code. If not the code is incorrect. \\\nCheck the message for more information\n',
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
        description: '#### Invalid API key\n',
      },
      '403': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  message: Schema.String.pipe(
                    Schema.withDecodingDefault(
                      Effect.succeed('Number of tries exceeded, please request a new code'),
                    ),
                  ),
                  success: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
                }),
              ),
            ),
          },
        },
        description:
          '#### Tries for this email exceeded. \nTo prevent abuse and brute forcing, we limit the number of checkCode requests for each email address to 20. \\\nThis means if more than 20 requests are made you will have to send another code to your user, this will reset the limit.\n',
      },
    },
    summary: 'Check verification code',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        code: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('123456'))),
        email: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('test@test.com'))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
