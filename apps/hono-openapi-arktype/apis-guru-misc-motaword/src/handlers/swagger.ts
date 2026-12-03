import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const swaggerHandler = new Hono().get(
  '/swagger',
  describeRoute({
    description: 'Get Swagger YAML',
    operationId: 'getSwaggerYaml',
    responses: {
      '200': {
        content: { 'text/yaml': { schema: resolver(type('string')) } },
        description: 'Swagger YAML',
      },
    },
    summary: 'OpenAPI YAML representation of our API',
    tags: ['Static'],
  }),
  (c) => { throw new Error('Not implemented') },
)
