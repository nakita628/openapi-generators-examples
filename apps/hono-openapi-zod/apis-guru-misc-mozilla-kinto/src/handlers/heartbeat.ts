import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const heartbeatHandler = new Hono().get(
  '/__heartbeat__',
  describeRoute({
    operationId: '__heartbeat__',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.record(z.string(), z.any())) } },
        description: 'Server is working properly.',
      },
      '503': {
        content: { 'application/json': { schema: resolver(z.record(z.string(), z.any())) } },
        description: 'One or more subsystems failing.',
      },
    },
    security: [],
    tags: ['Utilities'],
  }),
  (c) => { throw new Error('Not implemented') },
)
