import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            schema: resolver(v.union([AccessTokenResponseSchemaSchema, UserSchemaSchema])),
          },
        },
      },
      '400': BadRequestResponseResponse,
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
        password: v.string(),
        data: v.object({}),
        code_challenge: v.string(),
        code_challenge_method: v.picklist(['plain', 's256']),
        gotrue_meta_security: GoTrueSecuritySchema,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
