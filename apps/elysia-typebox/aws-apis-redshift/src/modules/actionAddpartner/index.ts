import { Elysia, t } from 'elysia'
import { ActionAddpartnerModel } from './model'

export const actionAddpartner = new Elysia()
  .get('/#Action=AddPartner', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAddpartnerModel.GET_AddPartnerQuery,
    headers: ActionAddpartnerModel.GET_AddPartnerHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Adds a partner integration to a cluster. This operation authorizes a partner to push status updates for the specified database. To complete the integration, you also set up the integration on the partner website.',
      operationId: 'GET_AddPartner',
    },
  })
  .post('/#Action=AddPartner', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAddpartnerModel.POST_AddPartnerQuery,
    headers: ActionAddpartnerModel.POST_AddPartnerHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Adds a partner integration to a cluster. This operation authorizes a partner to push status updates for the specified database. To complete the integration, you also set up the integration on the partner website.',
      operationId: 'POST_AddPartner',
    },
  })
