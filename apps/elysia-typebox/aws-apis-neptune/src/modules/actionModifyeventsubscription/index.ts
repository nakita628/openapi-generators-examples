import { Elysia, t } from 'elysia'
import { ActionModifyeventsubscriptionModel } from './model'

export const actionModifyeventsubscription = new Elysia()
  .get('/#Action=ModifyEventSubscription', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyeventsubscriptionModel.GET_ModifyEventSubscriptionQuery,
    headers: ActionModifyeventsubscriptionModel.GET_ModifyEventSubscriptionHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        "<p>Modifies an existing event notification subscription. Note that you can't modify the source identifiers using this call; to change source identifiers for a subscription, use the <a>AddSourceIdentifierToSubscription</a> and <a>RemoveSourceIdentifierFromSubscription</a> calls.</p> <p>You can see a list of the event categories for a given SourceType by using the <b>DescribeEventCategories</b> action.</p>",
      operationId: 'GET_ModifyEventSubscription',
    },
  })
  .post('/#Action=ModifyEventSubscription', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyeventsubscriptionModel.POST_ModifyEventSubscriptionQuery,
    headers: ActionModifyeventsubscriptionModel.POST_ModifyEventSubscriptionHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        "<p>Modifies an existing event notification subscription. Note that you can't modify the source identifiers using this call; to change source identifiers for a subscription, use the <a>AddSourceIdentifierToSubscription</a> and <a>RemoveSourceIdentifierFromSubscription</a> calls.</p> <p>You can see a list of the event categories for a given SourceType by using the <b>DescribeEventCategories</b> action.</p>",
      operationId: 'POST_ModifyEventSubscription',
    },
  })
