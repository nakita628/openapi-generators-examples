import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const healthzHandler = new Hono().get(
  '/healthz',
  describeRoute({
    summary: 'Quick health check',
    responses: {
      '200': {
        description: 'Service is healthy',
        content: { 'text/plain': { schema: resolver(z.string().meta({ examples: ['OK'] })) } },
      },
      '503': { description: 'Dependencies unavailable' },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
