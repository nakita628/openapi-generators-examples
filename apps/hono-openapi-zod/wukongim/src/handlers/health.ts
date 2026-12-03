import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    summary: 'Health Check',
    description: 'Check the health status of the WuKongIM server and cluster',
    tags: ['System'],
    responses: {
      '200': {
        description: 'Server is healthy',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                status: z
                  .string()
                  .meta({ examples: ['ok'] })
                  .exactOptional(),
              }),
            ),
          },
        },
      },
      '500': {
        description: 'Server is unhealthy',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                status: z
                  .string()
                  .meta({ examples: ['error'] })
                  .exactOptional(),
                message: z
                  .string()
                  .meta({ examples: ['Cluster status check failed'] })
                  .exactOptional(),
              }),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
