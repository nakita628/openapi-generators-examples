import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const debugHandler = new Hono().get(
  '/debug',
  describeRoute({
    tags: ['debug'],
    summary: 'Print debugging information',
    description: 'Print debugging information',
    operationId: 'debug',
    responses: {
      '200': {
        description: 'Debugging information',
        content: { 'application/json': { schema: resolver(type({ 'version?': 'string' })) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
