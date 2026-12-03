import { Elysia } from 'elysia'
import { HealthzModel } from './model'

export const healthz = new Elysia().get('/healthz', () => { throw new Error('Not implemented') }, {
  response: { 200: HealthzModel.check_healthz_healthz_getResponse200 },
  detail: { tags: [], summary: 'Check Healthz', operationId: 'check_healthz_healthz_get' },
})
