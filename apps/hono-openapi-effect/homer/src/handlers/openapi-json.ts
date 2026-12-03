import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const openapiJsonHandler = new Hono().get(
  '/openapi.json',
  describeRoute({
    tags: ['System'],
    summary: 'Get OpenAPI specification',
    operationId: 'openapiSpec',
    security: [],
    responses: {
      '200': {
        description: 'OpenAPI 3.0 specification in JSON format',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
