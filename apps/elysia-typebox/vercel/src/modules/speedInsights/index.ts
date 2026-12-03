import { Elysia, t } from 'elysia'
import { SpeedInsightsModel } from './model'

export const speedInsights = new Elysia().post('/speed-insights/toggle', ({ query, body }) => { throw new Error('Not implemented') }, {
  query: SpeedInsightsModel.createSpeedInsightsToggleQuery,
  body: SpeedInsightsModel.createSpeedInsightsToggleBody,
  response: {
    200: SpeedInsightsModel.createSpeedInsightsToggleResponse200,
    400: t.Void(),
    401: t.Void(),
    402: t.Void(),
    403: t.Void(),
    404: t.Void(),
    410: t.Void(),
  },
  detail: { tags: [], operationId: 'createSpeedInsightsToggle' },
})
