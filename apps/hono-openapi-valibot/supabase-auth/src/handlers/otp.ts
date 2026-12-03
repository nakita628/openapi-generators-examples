import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        description: 'Returned when unable to validate the email or phone number.',
        content: { 'application/json': { schema: resolver(ErrorSchemaSchema) } },
      },
      '429': RateLimitResponseResponse,
    },
  }),
  validator(
    'json',
    v.partial(
      v.object({
        email: v.pipe(v.string(), v.email()),
        phone: v.string(),
        channel: v.picklist(['sms', 'whatsapp']),
        create_user: v.boolean(),
        data: v.object({}),
        code_challenge_method: v.picklist(['s256', 'plain']),
        code_challenge: v.string(),
        gotrue_meta_security: GoTrueSecuritySchema,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
