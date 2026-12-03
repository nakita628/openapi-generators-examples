import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const statusHandler = new Hono().get(
  '/status',
  describeRoute({
    description: '',
    operationId: 'getStatus',
    responses: {
      '200': {
        content: { 'application/json': { schema: {} }, 'application/x-yaml': { schema: {} } },
        description: 'default',
      },
    },
    summary: 'Get the status of the API',
    tags: ['metadata'],
  }),
  (c) => { throw new Error('Not implemented') },
)
