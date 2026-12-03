import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { _400Response, _401Response, _500Response } from '../components'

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

export const securityHandler = new Hono()
  .get(
    '/security/csrf_token/',
    describeRoute({
      description: 'Fetch the CSRF token',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ result: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Result contains the CSRF token',
        },
        '401': _401Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Security'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/security/login',
    describeRoute({
      description: 'Authenticate and get a JWT access and refresh token',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    access_token: Type.Optional(Type.String()),
                    refresh_token: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
          description: 'Authentication Successful',
        },
        '400': _400Response,
        '401': _401Response,
        '500': _500Response,
      },
      tags: ['Security'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          password: Type.Optional(
            Type.String({
              description: 'The password for authentication',
              examples: ['complex-password'],
            }),
          ),
          provider: Type.Optional(
            Type.Union([Type.Literal('db'), Type.Literal('ldap')], {
              description: 'Choose an authentication provider',
              examples: ['db'],
            }),
          ),
          refresh: Type.Optional(
            Type.Boolean({
              description: 'If true a refresh token is provided also',
              examples: [true],
            }),
          ),
          username: Type.Optional(
            Type.String({ description: 'The username for authentication', examples: ['admin'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/security/refresh',
    describeRoute({
      description: 'Use the refresh token to get a new JWT access token',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    access_token: Type.Optional(
                      Type.String({ description: 'A new refreshed access token' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Refresh Successful',
        },
        '401': _401Response,
        '500': _500Response,
      },
      security: [{ jwt_refresh: [] }],
      tags: ['Security'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
