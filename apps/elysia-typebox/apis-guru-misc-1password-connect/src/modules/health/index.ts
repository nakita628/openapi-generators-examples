import { Elysia } from 'elysia'
import { ServiceDependencySchema } from '../../components/schemas'
import { HealthModel } from './model'

export const health = new Elysia()
  .model({ ServiceDependency: ServiceDependencySchema })
  .get('/health', () => { throw new Error('Not implemented') }, {
    response: { 200: HealthModel.GetServerHealthResponse200 },
    detail: {
      tags: ['Health'],
      summary: 'Get state of the server and its dependencies.',
      operationId: 'GetServerHealth',
    },
  })
