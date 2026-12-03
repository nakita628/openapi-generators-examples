import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const logsHandler = new Hono().get(
  '/logs',
  describeRoute({
    tags: ['Logs'],
    description: 'returns the log entries stored in the log buffer',
    operationId: 'getLogs',
    responses: {
      '200': {
        description: 'stored log entries',
        content: {
          'application/json': {
            schema: resolver(v.partial(v.object({ data: v.array(v.string()) }))),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
