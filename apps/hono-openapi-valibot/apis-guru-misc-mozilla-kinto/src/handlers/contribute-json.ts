import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const contributeJsonHandler = new Hono().get(
  '/contribute.json',
  describeRoute({
    operationId: 'contribute',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.record(v.string(), v.any())) } },
        description: 'Return open source contributing information.',
      },
    },
    security: [],
    tags: ['Utilities'],
  }),
  (c) => { throw new Error('Not implemented') },
)
