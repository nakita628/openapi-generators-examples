import { Elysia } from 'elysia'
import { HealthModel } from './model'

export const health = new Elysia().get('/health/check', ({ headers }) => { throw new Error('Not implemented') }, {
  headers: HealthModel.healthCheckHeaders,
  response: { 200: HealthModel.healthCheckResponse200 },
  detail: {
    tags: ['General services'],
    summary: '/health/check',
    description:
      'Health check\nUse this service to determine whether the Viator API is presently online and that your API key is valid. You should receive a response identical to the example shown. If you have not yet received an API key, please request one from your business development partner. If you have not yet signed up as a Viator merchant partner and would like to, please visit our [distribution partner website](https://www.viator.com/distribution-partners?mcid=58463#api-solutions)."\n',
    operationId: 'healthCheck',
  },
})
