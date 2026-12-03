import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const heartbeatHandler = new Hono().get(
  '/heartbeat',
  describeRoute({
    operationId: 'GetHeartbeat',
    responses: {
      '200': {
        content: { 'text/plain': { schema: resolver(z.string().meta({ examples: ['.'] })) } },
        description: 'OK',
      },
    },
    servers: [{ url: 'http://localhost:8080' }],
    summary: 'Ping the server for liveness',
    tags: ['Health'],
  }),
  (c) => { throw new Error('Not implemented') },
)
