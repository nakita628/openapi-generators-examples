import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ApiHealthStatusSchema } from '../components'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    description: 'Tests basic health of the service',
    operationId: 'getHealth',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApiHealthStatusSchema)),
          },
        },
        description: 'Health status',
      },
    },
    summary: 'Service health',
    tags: ['API Information'],
  }),
  (c) => { throw new Error('Not implemented') },
)
