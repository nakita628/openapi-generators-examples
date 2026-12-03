import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    summary: 'Health Check',
    description: 'Check the health status of the WuKongIM server and cluster',
    tags: ['System'],
    responses: {
      '200': {
        description: 'Server is healthy',
        content: { 'application/json': { schema: resolver(type({ 'status?': 'string' })) } },
      },
      '500': {
        description: 'Server is unhealthy',
        content: {
          'application/json': {
            schema: resolver(type({ 'status?': 'string', 'message?': 'string' })),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
