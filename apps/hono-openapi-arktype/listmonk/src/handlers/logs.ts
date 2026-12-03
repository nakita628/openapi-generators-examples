import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const logsHandler = new Hono().get(
  '/logs',
  describeRoute({
    tags: ['Logs'],
    description: 'returns the log entries stored in the log buffer',
    operationId: 'getLogs',
    responses: {
      '200': {
        description: 'stored log entries',
        content: { 'application/json': { schema: resolver(type({ 'data?': 'string[]' })) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
