import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccessTokenResponseSchemaSchema,
  RateLimitResponseResponse,
  AccessRefreshTokenRedirectResponseResponse,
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

export const verifyHandler = new Hono()
  .get(
    '/verify',
    describeRoute({
      summary:
        'Authenticate by verifying the possession of a one-time token. Usually for use as clickable links.',
      tags: ['auth'],
      security: [{ APIKeyAuth: [] }],
      responses: { '302': AccessRefreshTokenRedirectResponseResponse },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          token: Type.String(),
          type: Type.Union([
            Type.Literal('signup'),
            Type.Literal('invite'),
            Type.Literal('recovery'),
            Type.Literal('magiclink'),
            Type.Literal('email_change'),
          ]),
          redirect_to: Type.Optional(Type.String({ format: 'uri' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verify',
    describeRoute({
      summary: 'Authenticate by verifying the possession of a one-time token.',
      tags: ['auth'],
      security: [{ APIKeyAuth: [] }],
      responses: {
        '200': {
          description: 'An access and refresh token.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessTokenResponseSchemaSchema)),
            },
          },
        },
        '429': RateLimitResponseResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(
            Type.Union([
              Type.Literal('signup'),
              Type.Literal('recovery'),
              Type.Literal('invite'),
              Type.Literal('magiclink'),
              Type.Literal('email_change'),
              Type.Literal('sms'),
              Type.Literal('phone_change'),
            ]),
          ),
          token: Type.Optional(Type.String()),
          token_hash: Type.Optional(
            Type.String({
              description:
                'The hashed value of token. Applicable only if used with `type` and nothing else.\n',
            }),
          ),
          email: Type.Optional(
            Type.String({
              format: 'email',
              description: 'Applicable only if `type` is with regards to an email address.\n',
            }),
          ),
          phone: Type.Optional(
            Type.String({
              description: 'Applicable only if `type` is with regards to an phone number.\n',
            }),
          ),
          redirect_to: Type.Optional(
            Type.String({
              format: 'uri',
              description:
                '(Optional) URL to redirect back into the app on after verification completes successfully. If not specified will use the "Site URL" configuration option. If not allowed per the allow list it will use the "Site URL" configuration option.\n',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
