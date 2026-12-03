import { Elysia } from 'elysia'
import { ErrorModelSchema, HealthCheckSchema } from '../../components/schemas'
import { HealthcheckModel } from './model'

export const healthcheck = new Elysia()
  .model({ ErrorModel: ErrorModelSchema, HealthCheck: HealthCheckSchema })
  .get('/Healthcheck', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'HealthCheck',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Healthcheck'],
      summary: 'Get health check status',
      description: 'Returns the health status of the application',
      operationId: 'GetHealthCheck',
    },
  })
