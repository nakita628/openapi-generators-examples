import { Elysia, t } from 'elysia'
import { ActionDeletepartnerModel } from './model'

export const actionDeletepartner = new Elysia()
  .get('/#Action=DeletePartner', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletepartnerModel.GET_DeletePartnerQuery,
    headers: ActionDeletepartnerModel.GET_DeletePartnerHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        "Deletes a partner integration from a cluster. Data can still flow to the cluster until the integration is deleted at the partner's website.",
      operationId: 'GET_DeletePartner',
    },
  })
  .post('/#Action=DeletePartner', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletepartnerModel.POST_DeletePartnerQuery,
    headers: ActionDeletepartnerModel.POST_DeletePartnerHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        "Deletes a partner integration from a cluster. Data can still flow to the cluster until the integration is deleted at the partner's website.",
      operationId: 'POST_DeletePartner',
    },
  })
