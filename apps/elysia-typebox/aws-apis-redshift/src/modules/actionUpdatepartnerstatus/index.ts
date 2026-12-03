import { Elysia, t } from 'elysia'
import { ActionUpdatepartnerstatusModel } from './model'

export const actionUpdatepartnerstatus = new Elysia()
  .get('/#Action=UpdatePartnerStatus', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdatepartnerstatusModel.GET_UpdatePartnerStatusQuery,
    headers: ActionUpdatepartnerstatusModel.GET_UpdatePartnerStatusHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Updates the status of a partner integration.',
      operationId: 'GET_UpdatePartnerStatus',
    },
  })
  .post('/#Action=UpdatePartnerStatus', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdatepartnerstatusModel.POST_UpdatePartnerStatusQuery,
    headers: ActionUpdatepartnerstatusModel.POST_UpdatePartnerStatusHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Updates the status of a partner integration.',
      operationId: 'POST_UpdatePartnerStatus',
    },
  })
