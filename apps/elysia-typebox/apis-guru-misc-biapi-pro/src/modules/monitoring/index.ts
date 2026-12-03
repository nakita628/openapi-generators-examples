import { Elysia, t } from 'elysia'
import { MonitoringModel } from './model'

export const monitoring = new Elysia().get('/monitoring', ({ query }) => { throw new Error('Not implemented') }, {
  query: MonitoringModel.getMonitoringQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['Administration'],
    summary: 'get performances stats on this instance',
    operationId: 'getMonitoring',
  },
})
