import { Elysia, t } from 'elysia'
import { ReadinessModel } from './model'

export const readiness = new Elysia().get('/readiness', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['patrowl-engine'],
    summary: 'Readiness page',
    description: 'Return liveness page',
    operationId: 'getReadinessPage',
  },
})
