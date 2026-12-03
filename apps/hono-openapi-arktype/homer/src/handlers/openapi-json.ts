import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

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
        content: { 'application/json': { schema: resolver(type({})) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
