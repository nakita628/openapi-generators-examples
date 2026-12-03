import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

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
        content: {
          'application/json': { schema: resolver(v.partial(v.object({ version: v.string() }))) },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
