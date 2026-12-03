import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    description: 'Health',
    operationId: 'health',
    responses: { '200': { description: '' } },
    summary: 'Health',
    tags: ['Stats'],
  }),
  (c) => { throw new Error('Not implemented') },
)
