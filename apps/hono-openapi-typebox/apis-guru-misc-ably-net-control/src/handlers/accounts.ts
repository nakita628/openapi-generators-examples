import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AppPostSchema, AppResponseSchema, ErrorSchema } from '../components'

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

export const accountsHandler = new Hono()
  .get(
    '/accounts/:account_id/apps',
    describeRoute({
      description: 'List all applications for the specified account ID.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AppResponseSchema))),
            },
          },
          description: 'List of apps for the specified account are returned',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authentication failed',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Account not found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Internal server error',
        },
      },
      security: [{ bearer_auth: [] }],
      summary: 'Lists apps',
      tags: ['apps'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ account_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:account_id/apps',
    describeRoute({
      description: 'Creates an application with the specified properties.',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppResponseSchema)) },
          },
          description: 'App created',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Bad request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authentication failed',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Account not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Invalid request',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Internal server error',
        },
      },
      security: [{ bearer_auth: [] }],
      summary: 'Creates an app',
      tags: ['apps'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ account_id: Type.String() }))),
    validator('json', toStandardSchemaV1(AppPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
