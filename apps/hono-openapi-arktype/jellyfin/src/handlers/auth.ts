import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { AuthenticationInfoQueryResultSchema, NameIdPairSchema } from '../components'

export const authHandler = new Hono()
  .get(
    '/Auth/Keys',
    describeRoute({
      tags: ['Authentication'],
      summary: 'Get all keys.',
      operationId: 'GetKeys',
      responses: {
        '200': {
          description: 'Api keys retrieved.',
          content: {
            'application/json': { schema: resolver(AuthenticationInfoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(AuthenticationInfoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(AuthenticationInfoQueryResultSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Auth/Keys',
    describeRoute({
      tags: ['Authentication'],
      summary: 'Create a new api key.',
      operationId: 'CreateKey',
      responses: {
        '204': { description: 'Api key created.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator('query', type({ app: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Auth/Keys/:key',
    describeRoute({
      tags: ['Authentication'],
      summary: 'Remove an api key.',
      operationId: 'RevokeKey',
      responses: {
        '204': { description: 'Api key deleted.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator('param', type({ key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Auth/PasswordResetProviders',
    describeRoute({
      tags: ['Authentication'],
      summary: 'Get all password reset providers.',
      operationId: 'GetPasswordResetProviders',
      responses: {
        '200': {
          description: 'Password reset providers retrieved.',
          content: {
            'application/json': { schema: resolver(type(NameIdPairSchema).array()) },
            'application/json; profile="CamelCase"': {
              schema: resolver(type(NameIdPairSchema).array()),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(type(NameIdPairSchema).array()),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Auth/Providers',
    describeRoute({
      tags: ['Authentication'],
      summary: 'Get all auth providers.',
      operationId: 'GetAuthProviders',
      responses: {
        '200': {
          description: 'Auth providers retrieved.',
          content: {
            'application/json': { schema: resolver(type(NameIdPairSchema).array()) },
            'application/json; profile="CamelCase"': {
              schema: resolver(type(NameIdPairSchema).array()),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(type(NameIdPairSchema).array()),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
