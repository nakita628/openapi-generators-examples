import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { SummarySchema } from '../components'

export const summaryHandler = new Hono().get(
  '/summary',
  describeRoute({
    operationId: 'getSummary',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(SummarySchema) } },
        description: 'getSummary',
      },
    },
    tags: ['all'],
  }),
  (c) => { throw new Error('Not implemented') },
)
