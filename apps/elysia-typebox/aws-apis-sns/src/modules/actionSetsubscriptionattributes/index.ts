import { Elysia, t } from 'elysia'
import { ActionSetsubscriptionattributesModel } from './model'

export const actionSetsubscriptionattributes = new Elysia()
  .get('/#Action=SetSubscriptionAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetsubscriptionattributesModel.GET_SetSubscriptionAttributesQuery,
    headers: ActionSetsubscriptionattributesModel.GET_SetSubscriptionAttributesHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Allows a subscription owner to set an attribute of the subscription to a new value.',
      operationId: 'GET_SetSubscriptionAttributes',
    },
  })
  .post('/#Action=SetSubscriptionAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetsubscriptionattributesModel.POST_SetSubscriptionAttributesQuery,
    headers: ActionSetsubscriptionattributesModel.POST_SetSubscriptionAttributesHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Allows a subscription owner to set an attribute of the subscription to a new value.',
      operationId: 'POST_SetSubscriptionAttributes',
    },
  })
