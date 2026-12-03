import { Elysia, t } from 'elysia'
import { ActionAddsourceidentifiertosubscriptionModel } from './model'

export const actionAddsourceidentifiertosubscription = new Elysia()
  .get('/#Action=AddSourceIdentifierToSubscription', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAddsourceidentifiertosubscriptionModel.GET_AddSourceIdentifierToSubscriptionQuery,
    headers:
      ActionAddsourceidentifiertosubscriptionModel.GET_AddSourceIdentifierToSubscriptionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Adds a source identifier to an existing RDS event notification subscription.',
      operationId: 'GET_AddSourceIdentifierToSubscription',
    },
  })
  .post('/#Action=AddSourceIdentifierToSubscription', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAddsourceidentifiertosubscriptionModel.POST_AddSourceIdentifierToSubscriptionQuery,
    headers:
      ActionAddsourceidentifiertosubscriptionModel.POST_AddSourceIdentifierToSubscriptionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Adds a source identifier to an existing RDS event notification subscription.',
      operationId: 'POST_AddSourceIdentifierToSubscription',
    },
  })
