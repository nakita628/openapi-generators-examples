import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const apiHandler = new Hono().get(
  '/__api__',
  describeRoute({
    operationId: 'get_openapi_spec',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.record(v.string(), v.any())) } },
        description: 'Return an OpenAPI description of the running instance.',
      },
    },
    security: [],
    tags: ['Utilities'],
  }),
  (c) => { throw new Error('Not implemented') },
)
