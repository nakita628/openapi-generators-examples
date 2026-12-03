import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  GoTrueSecuritySchema,
  ErrorSchemaSchema,
  RateLimitResponseResponse,
  BadRequestResponseResponse,
} from '../components'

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
        description: 'Returned when unable to validate the email address or phone number.',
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
          Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({
            description: 'Applicable only if `type` is with regards to an email address.\n',
          }),
        ),
        phone: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Applicable only if `type` is with regards to an phone number.\n',
          }),
        ),
        type: Schema.optionalKey(
          Schema.Literals(['signup', 'email_change', 'sms', 'phone_change']),
        ),
        gotrue_meta_security: Schema.optionalKey(GoTrueSecuritySchema),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
