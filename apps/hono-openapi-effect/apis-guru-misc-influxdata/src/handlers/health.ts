import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { HealthCheckSchema, ServerErrorResponse } from '../components'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    operationId: 'GetHealth',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(HealthCheckSchema)) },
        },
        description: 'The instance is healthy',
      },
      '503': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(HealthCheckSchema)) },
        },
        description: 'The instance is unhealthy',
      },
      default: ServerErrorResponse,
    },
    summary: 'Get the health of an instance',
    tags: ['Health'],
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
