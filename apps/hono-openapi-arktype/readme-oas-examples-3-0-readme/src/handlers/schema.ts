import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const schemaHandler = new Hono().get(
  '/schema',
  describeRoute({
    operationId: 'getAPISchema',
    summary: 'Get our OpenAPI Definition',
    description: 'Returns a copy of our OpenAPI Definition.',
    tags: ['API Specification'],
    responses: {
      '200': {
        description: 'OpenAPI Definition data',
        content: { 'application/json': { schema: resolver(type('unknown')) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
