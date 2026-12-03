import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { HealthResponseSchema } from '../components'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    tags: ['Health'],
    summary: 'Get Health',
    description:
      'The health check endpoint enables you to periodically test the health of your Meilisearch instance.',
    operationId: 'get_health',
    responses: {
      '200': {
        description: 'Instance is healthy',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(HealthResponseSchema)),
            example: { status: 'available' },
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
