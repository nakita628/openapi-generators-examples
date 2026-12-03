import { Elysia } from 'elysia'
import { HealthResponseSchema, HealthStatusSchema } from '../../components/schemas'
import { HealthModel } from './model'

export const health = new Elysia()
  .model({ HealthResponse: HealthResponseSchema, HealthStatus: HealthStatusSchema })
  .get('/health', () => { throw new Error('Not implemented') }, {
    response: { 200: 'HealthResponse' },
    detail: {
      tags: ['Health'],
      summary: 'Get Health',
      description:
        'The health check endpoint enables you to periodically test the health of your Meilisearch instance.',
      operationId: 'get_health',
    },
  })
