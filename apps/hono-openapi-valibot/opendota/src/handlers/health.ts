import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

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
        content: { 'application/json; charset=utf-8': { schema: resolver(v.object({})) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
