import { Elysia } from 'elysia'
import { HealthModel } from './model'

export const health = new Elysia().get('/health', () => { throw new Error('Not implemented') }, {
  response: { 200: HealthModel.getHealthResponse200, 500: HealthModel.getHealthResponse500 },
  detail: {
    tags: ['System'],
    summary: 'Health Check',
    description: 'Check the health status of the WuKongIM server and cluster',
    operationId: 'getHealth',
  },
})
