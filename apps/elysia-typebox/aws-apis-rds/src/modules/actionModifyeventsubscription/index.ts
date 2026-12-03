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
        '<p>Modifies an existing RDS event notification subscription. You can\'t modify the source identifiers using this call. To change source identifiers for a subscription, use the <code>AddSourceIdentifierToSubscription</code> and <code>RemoveSourceIdentifierFromSubscription</code> calls.</p> <p>You can see a list of the event categories for a given source type (<code>SourceType</code>) in <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Events.html">Events</a> in the <i>Amazon RDS User Guide</i> or by using the <code>DescribeEventCategories</code> operation.</p>',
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
        '<p>Modifies an existing RDS event notification subscription. You can\'t modify the source identifiers using this call. To change source identifiers for a subscription, use the <code>AddSourceIdentifierToSubscription</code> and <code>RemoveSourceIdentifierFromSubscription</code> calls.</p> <p>You can see a list of the event categories for a given source type (<code>SourceType</code>) in <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Events.html">Events</a> in the <i>Amazon RDS User Guide</i> or by using the <code>DescribeEventCategories</code> operation.</p>',
      operationId: 'POST_ModifyEventSubscription',
    },
  })
