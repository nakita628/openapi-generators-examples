import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const helloHandler = new Hono().get(
  '/hello',
  describeRoute({
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
        },
      },
    },
  }),
  validator('query', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
