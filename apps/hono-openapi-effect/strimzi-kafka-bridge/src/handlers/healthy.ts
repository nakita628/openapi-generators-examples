import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const healthyHandler = new Hono().get(
  '/healthy',
  describeRoute({
    responses: {
      '200': { description: 'The bridge is healthy.' },
      '500': { description: 'The bridge is not healthy.' },
    },
    operationId: 'healthy',
    description:
      'Check if the bridge is running. This does not necessarily imply that it is ready to accept requests.',
  }),
  (c) => { throw new Error('Not implemented') },
)
