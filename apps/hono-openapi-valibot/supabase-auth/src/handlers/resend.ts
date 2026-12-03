import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  message_id: v.pipe(
                    v.string(),
                    v.description(
                      'Unique ID of the message as reported by the SMS sending provider. Useful for tracking deliverability problems.',
                    ),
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
        content: { 'application/json': { schema: resolver(ErrorSchemaSchema) } },
      },
      '429': RateLimitResponseResponse,
    },
  }),
  validator(
    'json',
    v.partial(
      v.object({
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('Applicable only if `type` is with regards to an email address.\n'),
        ),
        phone: v.pipe(
          v.string(),
          v.description('Applicable only if `type` is with regards to an phone number.\n'),
        ),
        type: v.picklist(['signup', 'email_change', 'sms', 'phone_change']),
        gotrue_meta_security: GoTrueSecuritySchema,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
