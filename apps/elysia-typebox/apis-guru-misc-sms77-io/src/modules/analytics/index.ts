import { Elysia } from 'elysia'
import { AnalyticsModel } from './model'

export const analytics = new Elysia().get('/analytics', ({ query }) => { throw new Error('Not implemented') }, {
  query: AnalyticsModel.AnalyticsQuery,
  response: { 200: AnalyticsModel.AnalyticsResponse200 },
  detail: { tags: ['analytics'], operationId: 'Analytics' },
})
