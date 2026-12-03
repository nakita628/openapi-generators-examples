import { Elysia } from 'elysia'
import { ApiHealthStatusSchema } from '../../components/schemas'
import { HealthModel } from './model'

export const health = new Elysia()
  .model({ ApiHealthStatus: ApiHealthStatusSchema })
  .get('/health', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ApiHealthStatus' },
    detail: {
      tags: ['API Information'],
      summary: 'Service health',
      description: 'Tests basic health of the service',
      operationId: 'getHealth',
    },
  })
