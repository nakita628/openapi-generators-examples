import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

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
        content: { 'application/json': { schema: resolver(z.object({})) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
