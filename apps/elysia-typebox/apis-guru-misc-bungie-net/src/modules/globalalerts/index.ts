import { Elysia, t } from 'elysia'
import { GlobalalertsModel } from './model'

export const globalalerts = new Elysia().get('/GlobalAlerts', ({ query }) => { throw new Error('Not implemented') }, {
  query: GlobalalertsModel.GetGlobalAlertsQuery,
  response: { 200: t.Void() },
  detail: {
    tags: [''],
    description:
      'Gets any active global alert for display in the forum banners, help pages, etc. Usually used for DOC alerts.',
    operationId: '.GetGlobalAlerts',
  },
})
