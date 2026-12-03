import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AuthenticationInfoQueryResultSchema, NameIdPairSchema } from '../components'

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
  .get(
    '/Auth/Keys',
    describeRoute({
      operationId: 'GetKeys',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AuthenticationInfoQueryResultSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(AuthenticationInfoQueryResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(AuthenticationInfoQueryResultSchema)),
            },
          },
          description: 'Api keys retrieved.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get all keys.',
      tags: ['ApiKey'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Auth/Keys',
    describeRoute({
      operationId: 'CreateKey',
      responses: {
        '204': { description: 'Api key created.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Create a new api key.',
      tags: ['ApiKey'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          app: Type.String({ description: 'Name of the app using the authentication key.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Auth/Keys/:key',
    describeRoute({
      operationId: 'RevokeKey',
      responses: {
        '204': { description: 'Api key deleted.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Remove an api key.',
      tags: ['ApiKey'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ key: Type.String({ description: 'The access token to delete.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Auth/PasswordResetProviders',
    describeRoute({
      operationId: 'GetPasswordResetProviders',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(NameIdPairSchema))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(NameIdPairSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(NameIdPairSchema))),
            },
          },
          description: 'Password reset providers retrieved.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get all password reset providers.',
      tags: ['Session'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Auth/Providers',
    describeRoute({
      operationId: 'GetAuthProviders',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(NameIdPairSchema))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(NameIdPairSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(NameIdPairSchema))),
            },
          },
          description: 'Auth providers retrieved.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get all auth providers.',
      tags: ['Session'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
