import { Elysia, t } from 'elysia'
import { StatisticsModel } from './model'

export const statistics = new Elysia()
  .get('/statistics/sms', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Statistics'],
      summary: 'Get SMS Statistics',
      operationId: 'Get SMS Statistics',
    },
  })
  .get('/statistics/voice', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Statistics'],
      summary: 'Get Voice Statistics',
      operationId: 'Get Voice Statistics',
    },
  })
