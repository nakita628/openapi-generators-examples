import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const readyHandler = new Hono().get(
  '/ready',
  describeRoute({
    tags: ['system'],
    summary: 'Readiness probe',
    description: 'Check if the application is ready to accept requests',
    operationId: 'readinessProbe',
    responses: {
      '200': { description: 'Application is ready' },
      '500': { description: 'Application is not ready' },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
