import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    operationId: 'getHealth',
    summary: 'Health Check',
    description:
      'Public endpoint, no authentication required. Use this for uptime monitors\nand load balancers. Returns 200 for healthy or degraded, 503 for unhealthy.\n',
    tags: ['System'],
    security: [],
    responses: {
      '200': {
        description: 'System is healthy or degraded (status field indicates which)',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                status: z
                  .enum(['healthy', 'degraded', 'unhealthy'])
                  .meta({ description: 'Overall health status' }),
                timestamp: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Current server time' }),
              }),
            ),
            example: { status: 'healthy', timestamp: '2026-03-09T12:00:00.000Z' },
          },
        },
      },
      '503': {
        description: 'System is unhealthy (status field will be "unhealthy")',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                status: z
                  .enum(['healthy', 'degraded', 'unhealthy'])
                  .meta({ description: 'Overall health status' }),
                timestamp: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Current server time' }),
              }),
            ),
            example: { status: 'unhealthy', timestamp: '2026-03-09T12:00:00.000Z' },
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
