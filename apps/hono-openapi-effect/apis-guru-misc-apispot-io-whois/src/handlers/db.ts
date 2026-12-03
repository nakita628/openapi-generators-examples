import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const dbHandler = new Hono().get(
  '/db',
  describeRoute({
    description: 'Query domain database',
    operationId: 'queryDb',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
        },
        description: 'OK',
      },
    },
  }),
  validator('query', Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
