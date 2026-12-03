import { Elysia } from 'elysia'
import { HealthResponseSchema, HealthResponsePartialSchema } from '../../components/schemas'
import { HealthModel } from './model'

export const health = new Elysia()
  .model({
    HealthResponse: HealthResponseSchema,
    HealthResponsePartial: HealthResponsePartialSchema,
  })
  .get('/health', () => { throw new Error('Not implemented') }, {
    response: { 200: 'HealthResponse' },
    detail: {
      tags: ['health'],
      description: 'Get the IX-API service health status.',
      operationId: 'api_health_read',
    },
  })
