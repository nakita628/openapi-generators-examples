import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const healthzHandler = new Hono().get(
  '/healthz',
  describeRoute({
    tags: ['system'],
    summary: 'Liveness probe',
    description: 'Check if the application is live',
    operationId: 'livenessProbe',
    responses: {
      '200': { description: 'Application is live' },
      '500': { description: 'Application is not live' },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
