import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const contentJsonHandler = new Hono().get(
  '/content.json',
  describeRoute({
    description: 'Accepts SQLite SQL query, returns JSON. Does not allow PRAGMA statements.',
    operationId: 'query',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.array(z.object({}))) } },
        description: 'Successful SQL results',
      },
      '400': { description: 'Bad request' },
      '500': { description: 'Internal server error' },
    },
    summary: 'Execute a SQLite SQL query against the content database',
  }),
  validator('query', z.object({ sql: z.string(), _shape: z.literal('array') })),
  (c) => { throw new Error('Not implemented') },
)
