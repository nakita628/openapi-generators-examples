import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { ErrorModelSchema, HealthCheckSchema } from '../components'

export const healthcheckHandler = new Hono().get(
  '/Healthcheck',
  describeRoute({
    description: 'Returns the health status of the application',
    operationId: 'GetHealthCheck',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(HealthCheckSchema) } },
        description: 'The health check object.',
      },
      '400': {
        content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        description: 'Bad Request',
      },
      '401': {
        content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        description: 'Unauthorized',
      },
      '404': {
        content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        description: 'Not Found',
      },
      '500': {
        content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        description: 'Internal Server Error',
      },
    },
    summary: 'Get health check status',
    tags: ['Healthcheck'],
  }),
  (c) => { throw new Error('Not implemented') },
)
