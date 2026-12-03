import { Elysia } from 'elysia'
import { ErrorSchema, HealthCheckSchema } from '../../components/schemas'
import { HealthModel } from './model'

export const health = new Elysia()
  .model({ Error: ErrorSchema, HealthCheck: HealthCheckSchema })
  .get('/health', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: HealthModel.GetHealthHeaders,
    response: { 200: 'HealthCheck', 503: 'HealthCheck', default: 'Error' },
    detail: {
      tags: ['Health'],
      summary: 'Get the health of an instance',
      operationId: 'GetHealth',
    },
  })
