import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    operationId: 'server_info',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.record(v.string(), v.any())) } },
        description: 'Return information about the running Instance.',
      },
    },
    security: [],
    tags: ['Utilities'],
  }),
  (c) => { throw new Error('Not implemented') },
)
