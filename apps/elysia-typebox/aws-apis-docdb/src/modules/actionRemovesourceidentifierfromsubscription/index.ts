import { Elysia, t } from 'elysia'
import { ActionRemovesourceidentifierfromsubscriptionModel } from './model'

export const actionRemovesourceidentifierfromsubscription = new Elysia()
  .get('/#Action=RemoveSourceIdentifierFromSubscription', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionRemovesourceidentifierfromsubscriptionModel.GET_RemoveSourceIdentifierFromSubscriptionQuery,
    headers:
      ActionRemovesourceidentifierfromsubscriptionModel.GET_RemoveSourceIdentifierFromSubscriptionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Removes a source identifier from an existing Amazon DocumentDB event notification subscription.',
      operationId: 'GET_RemoveSourceIdentifierFromSubscription',
    },
  })
  .post('/#Action=RemoveSourceIdentifierFromSubscription', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionRemovesourceidentifierfromsubscriptionModel.POST_RemoveSourceIdentifierFromSubscriptionQuery,
    headers:
      ActionRemovesourceidentifierfromsubscriptionModel.POST_RemoveSourceIdentifierFromSubscriptionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Removes a source identifier from an existing Amazon DocumentDB event notification subscription.',
      operationId: 'POST_RemoveSourceIdentifierFromSubscription',
    },
  })
