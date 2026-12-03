import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { SummarySchema } from '../components'

export const summaryHandler = new Hono().get(
  '/summary',
  describeRoute({
    operationId: 'getSummary',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(SummarySchema)) },
        },
        description: 'getSummary',
      },
    },
    tags: ['all'],
  }),
  (c) => { throw new Error('Not implemented') },
)
