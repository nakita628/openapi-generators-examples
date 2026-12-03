import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Union([AccessTokenResponseSchemaSchema, UserSchemaSchema]),
              ),
            ),
          },
        },
      },
      '400': BadRequestResponseResponse,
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
        password: Schema.optionalKey(Schema.String),
        data: Schema.optionalKey(Schema.Struct({})),
        code_challenge: Schema.optionalKey(Schema.String),
        code_challenge_method: Schema.optionalKey(Schema.Literals(['plain', 's256'])),
        gotrue_meta_security: Schema.optionalKey(GoTrueSecuritySchema),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
