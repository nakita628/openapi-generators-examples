import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorResponseSchema } from '../components'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    tags: ['Text Generation Inference'],
    summary: 'Health check method',
    operationId: 'health',
    responses: {
      '200': { description: 'Everything is working fine' },
      '503': {
        description: 'Text generation inference is down',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            example: { error: 'unhealthy', error_type: 'healthcheck' },
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
