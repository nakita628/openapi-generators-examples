import { Elysia, t } from 'elysia'
import { HealthModel } from './model'

export const health = new Elysia().get('/health', () => { throw new Error('Not implemented') }, {
  response: {
    200: HealthModel.getHealthResponse200,
    500: t.Void(),
    502: t.Void(),
    503: t.Void(),
    504: t.Void(),
  },
  detail: {
    tags: ['general'],
    summary: 'Service healthcheck.',
    description: 'Ping this endpoint to receive information about the health of the service.',
    operationId: 'getHealth',
    security: [{ APIKeyAuth: [] }],
  },
})
