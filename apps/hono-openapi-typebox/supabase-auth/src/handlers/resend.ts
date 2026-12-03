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

export const resendHandler = new Hono().post(
  '/resend',
  describeRoute({
    summary: 'Resends a one-time password (OTP) through email or SMS.',
    description:
      'Allows a user to resend an existing signup, sms, email_change or phone_change OTP.\n',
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
        description: 'Returned when unable to validate the email address or phone number.',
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
        email: Type.Optional(
          Type.String({
            format: 'email',
            description: 'Applicable only if `type` is with regards to an email address.\n',
          }),
        ),
        phone: Type.Optional(
          Type.String({
            description: 'Applicable only if `type` is with regards to an phone number.\n',
          }),
        ),
        type: Type.Optional(
          Type.Union([
            Type.Literal('signup'),
            Type.Literal('email_change'),
            Type.Literal('sms'),
            Type.Literal('phone_change'),
          ]),
        ),
        gotrue_meta_security: Type.Optional(GoTrueSecuritySchema),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
