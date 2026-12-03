import { Elysia, t } from 'elysia'
import { ActionDeleteeventsubscriptionModel } from './model'

export const actionDeleteeventsubscription = new Elysia()
  .get('/#Action=DeleteEventSubscription', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteeventsubscriptionModel.GET_DeleteEventSubscriptionQuery,
    headers: ActionDeleteeventsubscriptionModel.GET_DeleteEventSubscriptionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes an Amazon DocumentDB event notification subscription.',
      operationId: 'GET_DeleteEventSubscription',
    },
  })
  .post('/#Action=DeleteEventSubscription', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteeventsubscriptionModel.POST_DeleteEventSubscriptionQuery,
    headers: ActionDeleteeventsubscriptionModel.POST_DeleteEventSubscriptionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes an Amazon DocumentDB event notification subscription.',
      operationId: 'POST_DeleteEventSubscription',
    },
  })
