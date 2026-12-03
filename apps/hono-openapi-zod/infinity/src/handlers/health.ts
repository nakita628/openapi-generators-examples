import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    summary: ' Health',
    description:
      'health check endpoint\n\nReturns:\n    dict(unix=float): dict with unix time stamp',
    operationId: 'health',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: resolver(z.record(z.string(), z.number())) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
