import { Elysia, t } from 'elysia'
import { HealthzModel } from './model'

export const healthz = new Elysia().get('/healthz', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['healthcheck'],
    summary: 'health check',
    description:
      'This endpoint can be used to check if the application is running and responding to requests',
    operationId: 'healthz',
  },
})
