import { Elysia, t } from 'elysia'
import { HealthzModel } from './model'

export const healthz = new Elysia().get('/healthz', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void(), 500: t.Void() },
  detail: {
    tags: ['system'],
    summary: 'Liveness probe',
    description: 'Check if the application is live',
    operationId: 'livenessProbe',
  },
})
