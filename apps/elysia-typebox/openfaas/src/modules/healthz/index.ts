import { Elysia, t } from 'elysia'
import { HealthzModel } from './model'

export const healthz = new Elysia().get('/healthz', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void(), 500: t.Void() },
  detail: {
    tags: ['internal'],
    summary: 'Healthcheck',
    description: 'Healthcheck for the gateway, indicates if the gateway is running and available',
    operationId: 'healthcheck',
  },
})
