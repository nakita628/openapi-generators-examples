import { Elysia, t } from 'elysia'
import { LivenessModel } from './model'

export const liveness = new Elysia().get('/liveness', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['patrowl-engine'],
    summary: 'Liveness page',
    description: 'Return liveness page',
    operationId: 'getLivenessPage',
  },
})
