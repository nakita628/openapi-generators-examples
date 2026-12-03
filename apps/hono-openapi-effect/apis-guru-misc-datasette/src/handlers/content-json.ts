import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const contentJsonHandler = new Hono().get(
  '/content.json',
  describeRoute({
    description: 'Accepts SQLite SQL query, returns JSON. Does not allow PRAGMA statements.',
    operationId: 'query',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
          },
        },
        description: 'Successful SQL results',
      },
      '400': { description: 'Bad request' },
      '500': { description: 'Internal server error' },
    },
    summary: 'Execute a SQLite SQL query against the content database',
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ sql: Schema.String, _shape: Schema.Literal('array') }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
