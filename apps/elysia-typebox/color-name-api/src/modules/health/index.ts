import { Elysia } from 'elysia'
import { HealthModel } from './model'

export const health = new Elysia().get('/health', () => { throw new Error('Not implemented') }, {
  response: { 200: HealthModel.healthCheckResponse200 },
  detail: {
    tags: [],
    summary: 'Health check endpoint',
    description:
      'Returns the health status of the API. This endpoint is useful for monitoring,\nuptime checks, and load balancer health checks. Always returns a 200 status\nwhen the API is operational.\n',
    operationId: 'healthCheck',
  },
})
