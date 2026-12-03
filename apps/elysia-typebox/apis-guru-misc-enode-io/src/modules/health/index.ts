import { Elysia, t } from 'elysia'
import { HealthModel } from './model'

export const health = new Elysia()
  .get('/health/ready', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 503: HealthModel.getHealthReadyResponse503 },
    detail: {
      tags: ['Service Health'],
      summary: 'Check Service Readiness',
      description:
        'Gets the combined health status of the service and all functionalities and dependencies.',
      operationId: 'getHealthReady',
    },
  })
  .get('/health/vendors', () => { throw new Error('Not implemented') }, {
    response: { 200: HealthModel.getHealthVendorsResponse200 },
    detail: {
      tags: ['Service Health'],
      summary: 'Check Available Vendors',
      description: 'List the supported vendors and their current status.',
      operationId: 'getHealthVendors',
    },
  })
