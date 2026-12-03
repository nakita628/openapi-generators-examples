import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const heartbeatHandler = new Hono().get(
  '/__heartbeat__',
  describeRoute({
    operationId: '__heartbeat__',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type({ '[string]': 'unknown' })) } },
        description: 'Server is working properly.',
      },
      '503': {
        content: { 'application/json': { schema: resolver(type({ '[string]': 'unknown' })) } },
        description: 'One or more subsystems failing.',
      },
    },
    security: [],
    tags: ['Utilities'],
  }),
  (c) => { throw new Error('Not implemented') },
)
