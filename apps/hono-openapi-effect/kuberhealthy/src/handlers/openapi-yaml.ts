import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const openapiYamlHandler = new Hono().get(
  '/openapi.yaml',
  describeRoute({
    summary: 'Get OpenAPI specification',
    responses: {
      '200': {
        description: 'OpenAPI specification in YAML',
        content: {
          'application/yaml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
