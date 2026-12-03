import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                message_id: z
                  .string()
                  .meta({
                    description:
                      'Unique ID of the message as reported by the SMS sending provider. Useful for tracking deliverability problems.',
                  })
                  .exactOptional(),
              }),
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
    z.object({
      email: z
        .email()
        .meta({ description: 'Applicable only if `type` is with regards to an email address.\n' })
        .exactOptional(),
      phone: z
        .string()
        .meta({ description: 'Applicable only if `type` is with regards to an phone number.\n' })
        .exactOptional(),
      type: z.enum(['signup', 'email_change', 'sms', 'phone_change']).exactOptional(),
      gotrue_meta_security: GoTrueSecuritySchema.exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
