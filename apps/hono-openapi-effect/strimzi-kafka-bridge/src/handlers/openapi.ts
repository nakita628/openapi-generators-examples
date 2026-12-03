import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const openapiHandler = new Hono()
  .get(
    '/openapi',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'OpenAPI v3 specification in JSON format retrieved successfully.',
        },
      },
      operationId: 'openapi',
      description: 'Retrieves the OpenAPI v3 specification in JSON format.',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/openapi/v3',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'OpenAPI v3 specification in JSON format retrieved successfully.',
        },
      },
      operationId: 'openapiv3',
      description: 'Retrieves the OpenAPI v3 specification in JSON format.',
    }),
    (c) => { throw new Error('Not implemented') },
  )
