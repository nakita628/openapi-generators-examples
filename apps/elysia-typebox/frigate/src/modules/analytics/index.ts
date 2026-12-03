import { Elysia } from 'elysia'
import { AnalyticsModel } from './model'

export const analytics = new Elysia().get('/analytics/preview', () => { throw new Error('Not implemented') }, {
  response: { 200: AnalyticsModel.get_analytics_preview_analytics_preview_getResponse200 },
  detail: {
    tags: ['Analytics'],
    summary: 'Get Analytics Preview',
    description:
      '**Access:** Admin role required.\n\nGet the analytics report Frigate would send next, without sending it.',
    operationId: 'get_analytics_preview_analytics_preview_get',
    security: [{ frigateAdminAuth: [] }],
  },
})
