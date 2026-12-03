import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ProblemDetailsSchema,
  QuickConnectResultSchema,
  QuickConnectStateSchema,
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

export const quickConnectHandler = new Hono()
  .post(
    '/QuickConnect/Activate',
    describeRoute({
      operationId: 'Activate',
      responses: {
        '204': { description: 'Quick connect has been temporarily activated.' },
        '401': { description: 'Unauthorized' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Quick connect is unavailable on this server.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Temporarily activates quick connect for five minutes.',
      tags: ['QuickConnect'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/QuickConnect/Authorize',
    describeRoute({
      operationId: 'Authorize',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(Type.Boolean())),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(Type.Boolean())),
            },
          },
          description: 'Quick connect result authorized successfully.',
        },
        '401': { description: 'Unauthorized' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Unknown user id.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Authorizes a pending quick connect request.',
      tags: ['QuickConnect'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ code: Type.String({ description: 'Quick connect code to authorize.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/QuickConnect/Available',
    describeRoute({
      operationId: 'Available',
      responses: {
        '204': { description: 'Quick connect state set successfully.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Enables or disables quick connect.',
      tags: ['QuickConnect'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ status: Type.Optional(QuickConnectStateSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/QuickConnect/Connect',
    describeRoute({
      operationId: 'Connect',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(QuickConnectResultSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(QuickConnectResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(QuickConnectResultSchema)),
            },
          },
          description: 'Quick connect result returned.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Unknown quick connect secret.',
        },
      },
      summary: 'Attempts to retrieve authentication information.',
      tags: ['QuickConnect'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          secret: Type.String({
            description: 'Secret previously returned from the Initiate endpoint.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/QuickConnect/Deauthorize',
    describeRoute({
      operationId: 'Deauthorize',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(Type.Integer())),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(Type.Integer())),
            },
          },
          description: 'All quick connect devices were deleted.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Deauthorize all quick connect devices for the current user.',
      tags: ['QuickConnect'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/QuickConnect/Initiate',
    describeRoute({
      operationId: 'Initiate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(QuickConnectResultSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(QuickConnectResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(QuickConnectResultSchema)),
            },
          },
          description: 'Quick connect request successfully created.',
        },
        '401': { description: 'Quick connect is not active on this server.' },
      },
      summary: 'Initiate a new quick connect request.',
      tags: ['QuickConnect'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/QuickConnect/Status',
    describeRoute({
      operationId: 'GetStatus',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(QuickConnectStateSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(QuickConnectStateSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(QuickConnectStateSchema)),
            },
          },
          description: 'Quick connect state returned.',
        },
      },
      summary: 'Gets the current quick connect state.',
      tags: ['QuickConnect'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
