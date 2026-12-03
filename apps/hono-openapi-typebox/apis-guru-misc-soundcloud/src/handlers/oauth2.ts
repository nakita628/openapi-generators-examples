import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AuthorizationCodeSchema,
  ErrorSchema,
  PasswordSchema,
  RefreshTokenSchema,
  UnauthorizedResponse,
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

export const oauth2Handler = new Hono().post(
  '/oauth2/token',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json; charset=utf-8': {
            examples: {
              ExpiringToken: { $ref: '#/components/examples/ExpiringToken' },
              NonExpiringToken: { $ref: '#/components/examples/NonExpiringToken' },
            },
          },
        },
        description: 'Success',
      },
      '400': {
        content: {
          'application/json': {
            examples: {
              BadRequest: { $ref: '#/components/examples/BadRequest' },
              ErrorInvalidGrant: { $ref: '#/components/examples/ErrorInvalidGrant' },
              ErrorUnsupportedGrant: { $ref: '#/components/examples/ErrorUnsupportedGrant' },
            },
            schema: resolver(toStandardSchemaV1(Type.Union([ErrorSchema]))),
          },
        },
        description: 'Bad Request',
      },
      '401': UnauthorizedResponse,
    },
    security: [{ ClientId: [] }],
    summary:
      'This endpoint accepts POST requests and is used to provision access tokens once a user has authorized your application.',
    tags: ['oauth'],
  }),
  validator(
    'form',
    toStandardSchemaV1(Type.Union([AuthorizationCodeSchema, RefreshTokenSchema, PasswordSchema])),
  ),
  (c) => { throw new Error('Not implemented') },
)
