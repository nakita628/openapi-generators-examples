import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  GoTrueSecuritySchema,
  UserSchemaSchema,
  AccessTokenResponseSchemaSchema,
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
              toStandardSchemaV1(Type.Union([AccessTokenResponseSchemaSchema, UserSchemaSchema])),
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
    toStandardSchemaV1(
      Type.Object({
        email: Type.Optional(Type.String({ format: 'email' })),
        phone: Type.Optional(Type.String()),
        channel: Type.Optional(Type.Union([Type.Literal('sms'), Type.Literal('whatsapp')])),
        password: Type.Optional(Type.String()),
        data: Type.Optional(Type.Object({})),
        code_challenge: Type.Optional(Type.String()),
        code_challenge_method: Type.Optional(
          Type.Union([Type.Literal('plain'), Type.Literal('s256')]),
        ),
        gotrue_meta_security: Type.Optional(GoTrueSecuritySchema),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
