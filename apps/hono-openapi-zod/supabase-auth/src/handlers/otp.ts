import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
        description: 'Returned when unable to validate the email or phone number.',
        content: { 'application/json': { schema: resolver(ErrorSchemaSchema) } },
      },
      '429': RateLimitResponseResponse,
    },
  }),
  validator(
    'json',
    z.object({
      email: z.email().exactOptional(),
      phone: z.string().exactOptional(),
      channel: z.enum(['sms', 'whatsapp']).exactOptional(),
      create_user: z.boolean().exactOptional(),
      data: z.object({}).exactOptional(),
      code_challenge_method: z.enum(['s256', 'plain']).exactOptional(),
      code_challenge: z.string().exactOptional(),
      gotrue_meta_security: GoTrueSecuritySchema.exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
