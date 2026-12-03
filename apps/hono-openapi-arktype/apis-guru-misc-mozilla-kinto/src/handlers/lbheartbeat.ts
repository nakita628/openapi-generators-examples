import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const lbheartbeatHandler = new Hono().get(
  '/__lbheartbeat__',
  describeRoute({
    operationId: '__lbheartbeat__',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type({})) } },
        description: 'Returned if server is reachable.',
      },
    },
    security: [],
    tags: ['Utilities'],
  }),
  (c) => { throw new Error('Not implemented') },
)
