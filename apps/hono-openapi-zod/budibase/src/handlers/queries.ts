import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              schema: resolver(ExecuteQueryOutputSchema),
              examples: {
                REST: { $ref: '#/components/examples/restResponse' },
                SQL: { $ref: '#/components/examples/sqlResponse' },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ queryId: z.string() })),
    validator('header', z.object({ 'x-budibase-app-id': z.string().default('{{appId}}') })),
    validator('json', ExecuteQuerySchema),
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
              schema: resolver(QuerySearchSchema),
              examples: { queries: { $ref: '#/components/examples/queries' } },
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'x-budibase-app-id': z.string().default('{{appId}}') })),
    validator('json', NameSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
