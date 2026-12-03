import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { HealthStatusSchema } from '../components'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    tags: ['health'],
    summary: 'Checks if Typesense server is ready to accept requests.',
    description: 'Checks if Typesense server is ready to accept requests.',
    operationId: 'health',
    responses: {
      '200': {
        description: 'Search service is ready for requests.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(HealthStatusSchema)) },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
