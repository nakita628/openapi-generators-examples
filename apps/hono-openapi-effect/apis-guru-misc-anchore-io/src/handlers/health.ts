import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    description: 'Health check, returns 200 and no body if service is running',
    operationId: 'health_check',
    responses: { '200': { description: 'Empty body on success' } },
  }),
  (c) => { throw new Error('Not implemented') },
)
