import { Elysia, t } from 'elysia'
import { ActionGetsubscriptionattributesModel } from './model'

export const actionGetsubscriptionattributes = new Elysia()
  .get('/#Action=GetSubscriptionAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetsubscriptionattributesModel.GET_GetSubscriptionAttributesQuery,
    headers: ActionGetsubscriptionattributesModel.GET_GetSubscriptionAttributesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description: 'Returns all of the properties of a subscription.',
      operationId: 'GET_GetSubscriptionAttributes',
    },
  })
  .post('/#Action=GetSubscriptionAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetsubscriptionattributesModel.POST_GetSubscriptionAttributesQuery,
    headers: ActionGetsubscriptionattributesModel.POST_GetSubscriptionAttributesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description: 'Returns all of the properties of a subscription.',
      operationId: 'POST_GetSubscriptionAttributes',
    },
  })
