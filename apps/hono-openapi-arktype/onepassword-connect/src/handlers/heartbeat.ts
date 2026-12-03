import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const heartbeatHandler = new Hono().get(
  '/heartbeat',
  describeRoute({
    operationId: 'GetHeartbeat',
    tags: ['Health'],
    summary: 'Ping the server for liveness',
    servers: [{ url: 'http://localhost:8080' }],
    responses: {
      '200': { description: 'OK', content: { 'text/plain': { schema: resolver(type('string')) } } },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
