import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    description: 'Simple status check',
    operationId: 'ping',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type('string')) } },
        description: "Version check response, returns the api version prefix (e.g. 'v1')",
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
