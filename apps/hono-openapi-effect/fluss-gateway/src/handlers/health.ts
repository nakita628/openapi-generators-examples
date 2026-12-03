import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorEnvelopeSchema, HealthResponseSchema } from '../components'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    operationId: 'getHealth',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(HealthResponseSchema)) },
        },
        description: 'Gateway liveness and uptime',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorEnvelopeSchema)) },
        },
        description: 'This operation accepts no query parameters',
      },
      '405': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorEnvelopeSchema)) },
        },
        description: 'Wrong method for this route',
      },
    },
    summary: 'Returns process liveness and uptime without a backend RPC.',
    tags: ['health'],
  }),
  (c) => { throw new Error('Not implemented') },
)
