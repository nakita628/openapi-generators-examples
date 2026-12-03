import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  ExecuteQuerySchema,
  ExecuteQueryOutputSchema,
  QuerySearchSchema,
  NameSearchSchema,
} from '../components'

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
              schema: resolver(Schema.toStandardSchemaV1(ExecuteQueryOutputSchema)),
              examples: {
                REST: { $ref: '#/components/examples/restResponse' },
                SQL: { $ref: '#/components/examples/sqlResponse' },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ queryId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-budibase-app-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{appId}}')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ExecuteQuerySchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(QuerySearchSchema)),
              examples: { queries: { $ref: '#/components/examples/queries' } },
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-budibase-app-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{appId}}')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(NameSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
