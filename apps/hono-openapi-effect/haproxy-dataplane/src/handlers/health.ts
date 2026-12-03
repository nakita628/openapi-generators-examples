import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { HealthSchema, DefaultErrorResponse } from '../components'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    description: 'Return managed services health',
    operationId: 'getHealth',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(HealthSchema)) },
        },
        description: 'Success',
      },
      default: DefaultErrorResponse,
    },
    summary: 'Return managed services health',
    tags: ['Health'],
  }),
  (c) => { throw new Error('Not implemented') },
)
