import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    operationId: 'healthCheck',
    summary: 'Health check endpoint',
    description:
      'Returns the health status of the API. This endpoint is useful for monitoring,\nuptime checks, and load balancer health checks. Always returns a 200 status\nwhen the API is operational.\n',
    responses: {
      '200': {
        description: 'OK - API is healthy and operational',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                status: z
                  .literal('ok')
                  .meta({ examples: ['ok'] })
                  .exactOptional(),
                timestamp: z.iso
                  .datetime({ offset: true })
                  .meta({ examples: ['2025-12-08T10:30:00.000Z'] })
                  .exactOptional(),
              }),
            ),
            example: { status: 'ok', timestamp: '2025-12-08T10:30:00.000Z' },
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
