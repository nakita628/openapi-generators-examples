import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const swaggerHandler = new Hono().get(
  '/swagger',
  describeRoute({
    description: 'Get Swagger YAML',
    operationId: 'getSwaggerYaml',
    responses: {
      '200': {
        content: { 'text/yaml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        description: 'Swagger YAML',
      },
    },
    summary: 'OpenAPI YAML representation of our API',
    tags: ['Static'],
  }),
  (c) => { throw new Error('Not implemented') },
)
