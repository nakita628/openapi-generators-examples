import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ExecuteQuerySchema,
  ExecuteQueryOutputSchema,
  QuerySearchSchema,
  NameSearchSchema,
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

export const queriesHandler = new Hono()
  .post(
    '/queries/:queryId',
    describeRoute({
      operationId: 'queryExecute',
      summary: 'Execute a query',
      description:
        'Queries which have been created within a Budibase app can be executed using this,',
      tags: ['queries'],
      responses: {
        '200': {
          description: 'Returns the result of the query execution.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ExecuteQueryOutputSchema)),
              examples: {
                REST: { $ref: '#/components/examples/restResponse' },
                SQL: { $ref: '#/components/examples/sqlResponse' },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ queryId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-budibase-app-id': Type.Optional(Type.String({ default: '{{appId}}' })) }),
      ),
    ),
    validator('json', toStandardSchemaV1(ExecuteQuerySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queries/search',
    describeRoute({
      operationId: 'querySearch',
      summary: 'Search for queries',
      description: 'Based on query properties (currently only name) search for queries.',
      tags: ['queries'],
      responses: {
        '200': {
          description: 'Returns the queries found based on the search parameters.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(QuerySearchSchema)),
              examples: { queries: { $ref: '#/components/examples/queries' } },
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-budibase-app-id': Type.Optional(Type.String({ default: '{{appId}}' })) }),
      ),
    ),
    validator('json', toStandardSchemaV1(NameSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
