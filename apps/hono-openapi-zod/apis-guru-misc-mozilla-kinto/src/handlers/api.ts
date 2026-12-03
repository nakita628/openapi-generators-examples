import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const apiHandler = new Hono().get(
  '/__api__',
  describeRoute({
    operationId: 'get_openapi_spec',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.record(z.string(), z.any())) } },
        description: 'Return an OpenAPI description of the running instance.',
      },
    },
    security: [],
    tags: ['Utilities'],
  }),
  (c) => { throw new Error('Not implemented') },
)
