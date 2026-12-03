import { Elysia } from 'elysia'
import { HealthStatusSchema } from '../../components/schemas'
import { HealthModel } from './model'

export const health = new Elysia()
  .model({ HealthStatus: HealthStatusSchema })
  .get('/health', () => { throw new Error('Not implemented') }, {
    response: { 200: 'HealthStatus' },
    detail: {
      tags: ['health'],
      summary: 'Checks if Typesense server is ready to accept requests.',
      description: 'Checks if Typesense server is ready to accept requests.',
      operationId: 'health',
    },
  })
