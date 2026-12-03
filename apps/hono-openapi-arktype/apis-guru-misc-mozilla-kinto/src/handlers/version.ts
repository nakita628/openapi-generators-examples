import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const versionHandler = new Hono().get(
  '/__version__',
  describeRoute({
    operationId: '__version__',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type({ '[string]': 'unknown' })) } },
        description: 'Return the running Instance version information.',
      },
    },
    security: [],
    tags: ['Utilities'],
  }),
  (c) => { throw new Error('Not implemented') },
)
