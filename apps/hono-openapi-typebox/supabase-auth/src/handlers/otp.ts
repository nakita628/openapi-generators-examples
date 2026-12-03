import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  GoTrueSecuritySchema,
  ErrorSchemaSchema,
  RateLimitResponseResponse,
  BadRequestResponseResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const otpHandler = new Hono().post(
  '/otp',
  describeRoute({
    summary: 'Authenticate a user by sending them a One-Time Password over email or SMS.',
    tags: ['auth'],
    security: [{ APIKeyAuth: [] }],
    responses: {
      '200': {
        description:
          'A One-Time Password was sent to the email or phone. To obfuscate whether such an address or number already exists in the system this response is sent in both cases.',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  message_id: Type.Optional(
                    Type.String({
                      description:
                        'Unique ID of the message as reported by the SMS sending provider. Useful for tracking deliverability problems.',
                    }),
                  ),
                }),
              ),
            ),
          },
        },
      },
      '400': BadRequestResponseResponse,
      '422': {
        description: 'Returned when unable to validate the email or phone number.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)) },
        },
      },
      '429': RateLimitResponseResponse,
    },
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        email: Type.Optional(Type.String({ format: 'email' })),
        phone: Type.Optional(Type.String()),
        channel: Type.Optional(Type.Union([Type.Literal('sms'), Type.Literal('whatsapp')])),
        create_user: Type.Optional(Type.Boolean()),
        data: Type.Optional(Type.Object({})),
        code_challenge_method: Type.Optional(
          Type.Union([Type.Literal('s256'), Type.Literal('plain')]),
        ),
        code_challenge: Type.Optional(Type.String()),
        gotrue_meta_security: Type.Optional(GoTrueSecuritySchema),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
