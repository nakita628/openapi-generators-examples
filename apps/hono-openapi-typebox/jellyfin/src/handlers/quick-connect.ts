import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ProblemDetailsSchema, QuickConnectResultSchema } from '../components'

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

export const quickConnectHandler = new Hono()
  .post(
    '/QuickConnect/Authorize',
    describeRoute({
      tags: ['Authentication'],
      summary: 'Authorizes a pending quick connect request.',
      operationId: 'AuthorizeQuickConnect',
      responses: {
        '200': {
          description: 'Quick connect result authorized successfully.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(Type.Boolean())),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(Type.Boolean())),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': {
          description: 'Unknown user id.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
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
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          code: Type.String(),
          userId: Type.Optional(Type.String({ format: 'uuid' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/QuickConnect/Connect',
    describeRoute({
      tags: ['Authentication'],
      summary: 'Attempts to retrieve authentication information.',
      operationId: 'GetQuickConnectState',
      responses: {
        '200': {
          description: 'Quick connect result returned.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(QuickConnectResultSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(QuickConnectResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(QuickConnectResultSchema)),
            },
          },
        },
        '404': {
          description: 'Unknown quick connect secret.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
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
    }),
    validator('query', toStandardSchemaV1(Type.Object({ secret: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/QuickConnect/Enabled',
    describeRoute({
      tags: ['Authentication'],
      summary: 'Gets the current quick connect state.',
      operationId: 'GetQuickConnectEnabled',
      responses: {
        '200': {
          description: 'Quick connect state returned.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(Type.Boolean())),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(Type.Boolean())),
            },
          },
        },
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
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/QuickConnect/Initiate',
    describeRoute({
      tags: ['Authentication'],
      summary: 'Initiate a new quick connect request.',
      operationId: 'InitiateQuickConnect',
      responses: {
        '200': {
          description: 'Quick connect request successfully created.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(QuickConnectResultSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(QuickConnectResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(QuickConnectResultSchema)),
            },
          },
        },
        '401': {
          description: 'Quick connect is not active on this server.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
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
    }),
    (c) => { throw new Error('Not implemented') },
  )
