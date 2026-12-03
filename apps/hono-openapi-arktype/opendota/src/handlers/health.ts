import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    operationId: 'get_health',
    summary: 'GET /health',
    description: 'Get service health data',
    tags: ['health'],
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json; charset=utf-8': { schema: resolver(type({})) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
