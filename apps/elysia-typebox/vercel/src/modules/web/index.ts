import { Elysia, t } from 'elysia'
import { WebModel } from './model'

export const web = new Elysia().post('/web/insights/toggle', ({ query, body }) => { throw new Error('Not implemented') }, {
  query: WebModel.createWebInsightsToggleQuery,
  body: WebModel.createWebInsightsToggleBody,
  response: {
    200: WebModel.createWebInsightsToggleResponse200,
    400: t.Void(),
    401: t.Void(),
    403: t.Void(),
    404: t.Void(),
    410: t.Void(),
  },
  detail: { tags: [], operationId: 'createWebInsightsToggle' },
})
