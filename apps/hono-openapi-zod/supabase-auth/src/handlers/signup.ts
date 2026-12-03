import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  GoTrueSecuritySchema,
  UserSchemaSchema,
  AccessTokenResponseSchemaSchema,
  RateLimitResponseResponse,
  BadRequestResponseResponse,
} from '../components'

export const signupHandler = new Hono().post(
  '/signup',
  describeRoute({
    summary: 'Signs a user up.',
    description: 'Creates a new user.\n',
    tags: ['auth'],
    security: [{ APIKeyAuth: [] }],
    responses: {
      '200': {
        description:
          'A user already exists and is not confirmed (in which case a user object is returned). A user did not exist and is signed up. If email or phone confirmation is enabled, returns a user object. If confirmation is disabled, returns an access token and refresh token response.\n',
        content: {
          'application/json': {
            schema: resolver(z.xor([AccessTokenResponseSchemaSchema, UserSchemaSchema])),
          },
        },
      },
      '400': BadRequestResponseResponse,
      '429': RateLimitResponseResponse,
    },
  }),
  validator(
    'json',
    z.object({
      email: z.email().exactOptional(),
      phone: z.string().exactOptional(),
      channel: z.enum(['sms', 'whatsapp']).exactOptional(),
      password: z.string().exactOptional(),
      data: z.object({}).exactOptional(),
      code_challenge: z.string().exactOptional(),
      code_challenge_method: z.enum(['plain', 's256']).exactOptional(),
      gotrue_meta_security: GoTrueSecuritySchema.exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
