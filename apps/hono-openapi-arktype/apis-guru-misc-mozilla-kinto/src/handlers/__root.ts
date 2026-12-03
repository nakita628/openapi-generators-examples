import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    operationId: 'server_info',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type({ '[string]': 'unknown' })) } },
        description: 'Return information about the running Instance.',
      },
    },
    security: [],
    tags: ['Utilities'],
  }),
  (c) => { throw new Error('Not implemented') },
)
