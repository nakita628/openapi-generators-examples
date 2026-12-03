import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    description:
      'Returns `200 OK` if the database is reachable and dynamic config has\nloaded, otherwise `503 Service Unavailable`. Used by the GKE ingress\nfor health checks. Response body is plain text for probe simplicity.\n',
    operationId: 'getHealth',
    responses: {
      '200': {
        content: { 'text/plain': { schema: resolver(z.string().meta({ examples: ['OK'] })) } },
        description: 'Service is healthy',
      },
      '503': {
        content: {
          'text/plain': {
            schema: resolver(z.string().meta({ examples: ['Service Unavailable'] })),
          },
        },
        description: 'Service is unhealthy',
      },
    },
    security: [],
    summary: 'Health probe for Kubernetes readiness/liveness',
    tags: ['system'],
  }),
  (c) => { throw new Error('Not implemented') },
)
