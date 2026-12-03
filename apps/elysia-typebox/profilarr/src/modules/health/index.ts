import { Elysia } from 'elysia'
import { HealthModel } from './model'

export const health = new Elysia().get('/health', () => { throw new Error('Not implemented') }, {
  response: { 200: HealthModel.getHealthResponse200, 503: HealthModel.getHealthResponse503 },
  detail: {
    tags: ['System'],
    summary: 'Health Check',
    description:
      'Public endpoint, no authentication required. Use this for uptime monitors\nand load balancers. Returns 200 for healthy or degraded, 503 for unhealthy.\n',
    operationId: 'getHealth',
  },
})
