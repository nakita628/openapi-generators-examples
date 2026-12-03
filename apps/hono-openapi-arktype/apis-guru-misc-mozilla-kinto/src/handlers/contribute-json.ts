import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const contributeJsonHandler = new Hono().get(
  '/contribute.json',
  describeRoute({
    operationId: 'contribute',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type({ '[string]': 'unknown' })) } },
        description: 'Return open source contributing information.',
      },
    },
    security: [],
    tags: ['Utilities'],
  }),
  (c) => { throw new Error('Not implemented') },
)
