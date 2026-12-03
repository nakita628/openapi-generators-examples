import { Elysia, t } from 'elysia'
import { WarmupModel } from './model'

export const warmup = new Elysia().get('/warmup', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void(), 503: t.Void() },
  detail: { tags: ['Warmup'], operationId: 'getWarmup' },
})
