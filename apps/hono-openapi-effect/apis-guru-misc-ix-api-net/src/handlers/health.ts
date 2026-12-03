import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { HealthResponseSchema } from '../components'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    description: 'Get the IX-API service health status.',
    operationId: 'api_health_read',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(HealthResponseSchema)) },
        },
        description: 'Health Status Response',
      },
    },
    tags: ['health'],
  }),
  (c) => { throw new Error('Not implemented') },
)
