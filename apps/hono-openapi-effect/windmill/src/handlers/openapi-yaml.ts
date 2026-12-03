import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const openapiYamlHandler = new Hono().get(
  '/openapi.yaml',
  describeRoute({
    summary: 'get openapi yaml spec',
    operationId: 'getOpenApiYaml',
    tags: ['settings'],
    responses: {
      '200': {
        description: 'openapi yaml file content',
        content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
