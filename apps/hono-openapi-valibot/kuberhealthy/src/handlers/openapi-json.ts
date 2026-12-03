import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const openapiJsonHandler = new Hono().get(
  '/openapi.json',
  describeRoute({
    summary: 'Get OpenAPI specification',
    responses: {
      '200': {
        description: 'OpenAPI specification in JSON',
        content: { 'application/json': { schema: resolver(v.object({})) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
