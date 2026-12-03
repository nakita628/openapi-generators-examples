import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    operationId: 'get_health',
    responses: {
      '200': {
        content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        description: 'Service healthy',
      },
    },
    summary: 'Return 200 OK if healthy. Used for readiness and liveness probes.',
    tags: ['crate::srv'],
  }),
  (c) => { throw new Error('Not implemented') },
)
