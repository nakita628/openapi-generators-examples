import { Elysia } from 'elysia'
import { GlobalAlertSchema, StreamInfoSchema } from '../../components/schemas'
import { GlobalalertsModel } from './model'

export const globalalerts = new Elysia()
  .model({ GlobalAlert: GlobalAlertSchema, StreamInfo: StreamInfoSchema })
  .get('/GlobalAlerts', ({ query }) => { throw new Error('Not implemented') }, {
    query: GlobalalertsModel.GetGlobalAlertsQuery,
    response: { 200: GlobalalertsModel.GetGlobalAlertsResponse200 },
    detail: {
      tags: [''],
      description:
        'Gets any active global alert for display in the forum banners, help pages, etc. Usually used for DOC alerts.',
      operationId: '.GetGlobalAlerts',
    },
  })
