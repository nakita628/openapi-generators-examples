import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { AuthenticationInfoQueryResultSchema, NameIdPairSchema } from '../components'

export const authHandler = new Hono()
  .get(
    '/Auth/Keys',
    describeRoute({
      operationId: 'GetKeys',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AuthenticationInfoQueryResultSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(AuthenticationInfoQueryResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(AuthenticationInfoQueryResultSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app: Schema.String.annotate({
            description: 'Name of the app using the authentication key.',
          }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String.annotate({ description: 'The access token to delete.' }),
        }),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NameIdPairSchema))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NameIdPairSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NameIdPairSchema))),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NameIdPairSchema))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NameIdPairSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NameIdPairSchema))),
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
