import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  GoTrueSecuritySchema,
  ErrorSchemaSchema,
  RateLimitResponseResponse,
  BadRequestResponseResponse,
} from '../components'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  message_id: Schema.optionalKey(
                    Schema.String.annotate({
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
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)) },
        },
      },
      '429': RateLimitResponseResponse,
    },
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        email: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
        ),
        phone: Schema.optionalKey(Schema.String),
        channel: Schema.optionalKey(Schema.Literals(['sms', 'whatsapp'])),
        create_user: Schema.optionalKey(Schema.Boolean),
        data: Schema.optionalKey(Schema.Struct({})),
        code_challenge_method: Schema.optionalKey(Schema.Literals(['s256', 'plain'])),
        code_challenge: Schema.optionalKey(Schema.String),
        gotrue_meta_security: Schema.optionalKey(GoTrueSecuritySchema),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
