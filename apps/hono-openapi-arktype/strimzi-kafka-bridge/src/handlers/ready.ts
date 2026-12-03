import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const readyHandler = new Hono().get(
  '/ready',
  describeRoute({
    responses: {
      '200': { description: 'The bridge is ready.' },
      '500': { description: 'The bridge is not ready.' },
    },
    operationId: 'ready',
    description: 'Check if the bridge is ready and can accept requests.',
  }),
  (c) => { throw new Error('Not implemented') },
)
