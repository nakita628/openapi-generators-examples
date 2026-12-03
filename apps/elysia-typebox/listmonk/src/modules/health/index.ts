import { Elysia } from 'elysia'
import { HealthModel } from './model'

export const health = new Elysia().get('/health', () => { throw new Error('Not implemented') }, {
  response: { 200: HealthModel.getHealthCheckResponse200 },
  detail: {
    tags: ['Miscellaneous'],
    description: 'healthcheck endpoint',
    operationId: 'getHealthCheck',
  },
})
