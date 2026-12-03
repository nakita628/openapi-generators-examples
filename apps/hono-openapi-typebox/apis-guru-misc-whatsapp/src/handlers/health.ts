import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    deprecated: false,
    operationId: 'CheckHealth',
    responses: { '200': { description: '' } },
    summary: 'Check-Health',
    tags: ['Health'],
  }),
  (c) => { throw new Error('Not implemented') },
)
