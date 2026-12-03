import { Elysia, t } from 'elysia'
import { HealthcheckModel } from './model'

export const healthcheck = new Elysia().get('/healthcheck', () => { throw new Error('Not implemented') }, {
  response: { 204: t.Void() },
  detail: {
    tags: ['healthCheck'],
    description: 'check that the API server is up and running',
    operationId: 'healthCheck',
  },
})
