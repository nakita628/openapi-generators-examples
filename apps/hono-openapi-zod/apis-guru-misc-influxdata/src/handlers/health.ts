import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { HealthCheckSchema, ServerErrorResponse } from '../components'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    operationId: 'GetHealth',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(HealthCheckSchema) } },
        description: 'The instance is healthy',
      },
      '503': {
        content: { 'application/json': { schema: resolver(HealthCheckSchema) } },
        description: 'The instance is unhealthy',
      },
      default: ServerErrorResponse,
    },
    summary: 'Get the health of an instance',
    tags: ['Health'],
  }),
  validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
