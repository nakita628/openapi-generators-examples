import { Elysia, t } from 'elysia'
import { RealTimeModel } from './model'

export const realTime = new Elysia().post('/real-time', ({ body }) => { throw new Error('Not implemented') }, {
  body: RealTimeModel.postRealTimeBody,
  response: { 200: t.Void() },
  detail: {
    tags: ['real_time_events'],
    description: '(Ignored)\n',
    operationId: 'postRealTime',
    security: [{ basicAuth: [] }],
  },
})
