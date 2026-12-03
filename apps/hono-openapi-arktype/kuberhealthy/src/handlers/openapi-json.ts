import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const openapiJsonHandler = new Hono().get(
  '/openapi.json',
  describeRoute({
    summary: 'Get OpenAPI specification',
    responses: {
      '200': {
        description: 'OpenAPI specification in JSON',
        content: { 'application/json': { schema: resolver(type({})) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
