import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const openapiJsonHandler = new Hono().get(
  '/openapi.json',
  describeRoute({
    operationId: 'getOpenApiSpec',
    summary: 'OpenAPI Specification',
    description:
      'Returns the resolved OpenAPI 3.1 spec as a single JSON document.\nUseful for generating client SDKs or feeding to documentation tools.\n',
    tags: ['System'],
    responses: {
      '200': {
        description: 'OpenAPI specification',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
        },
      },
      '403': {
        description: 'API key does not have the required permission',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  error: Schema.String.annotate({
                    description: 'Error message',
                    jsonSchemaExamples: ['Unauthorized'],
                  }),
                }),
              ),
            ),
            example: { error: 'API key does not have read access to System' },
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
