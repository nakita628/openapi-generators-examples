import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AuthAuthenticatePayloadSchema,
  AuthAuthenticateResponseSchema,
  AuthOauthPayloadSchema,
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

export const authHandler = new Hono()
  .post(
    '/auth',
    describeRoute({
      description:
        '**Access policy**: public\nUse this environment(endpoint) to authenticate against Portainer using a username and password.',
      operationId: 'AuthenticateUser',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AuthAuthenticateResponseSchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '422': { description: 'Invalid Credentials' },
        '500': { description: 'Server error' },
      },
      summary: 'Authenticate',
      tags: ['auth'],
    }),
    validator('json', toStandardSchemaV1(AuthAuthenticatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/logout',
    describeRoute({
      description: '**Access policy**: public',
      operationId: 'Logout',
      responses: { '204': { description: 'Success' }, '500': { description: 'Server error' } },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Logout',
      tags: ['auth'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/oauth/validate',
    describeRoute({
      description: '**Access policy**: public',
      operationId: 'ValidateOAuth',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AuthAuthenticateResponseSchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '422': { description: 'Invalid Credentials' },
        '500': { description: 'Server error' },
      },
      summary: 'Authenticate with OAuth',
      tags: ['auth'],
    }),
    validator('json', toStandardSchemaV1(AuthOauthPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
