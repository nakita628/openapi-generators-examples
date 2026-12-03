import { Elysia, t } from 'elysia'
import { ActionUnsubscribeModel } from './model'

export const actionUnsubscribe = new Elysia()
  .get('/#Action=Unsubscribe', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUnsubscribeModel.GET_UnsubscribeQuery,
    headers: ActionUnsubscribeModel.GET_UnsubscribeHeaders,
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
        "<p>Deletes a subscription. If the subscription requires authentication for deletion, only the owner of the subscription or the topic's owner can unsubscribe, and an Amazon Web Services signature is required. If the <code>Unsubscribe</code> call does not require authentication and the requester is not the subscription owner, a final cancellation message is delivered to the endpoint, so that the endpoint owner can easily resubscribe to the topic if the <code>Unsubscribe</code> request was unintended.</p> <note> <p>Amazon SQS queue subscriptions require authentication for deletion. Only the owner of the subscription, or the owner of the topic can unsubscribe using the required Amazon Web Services signature.</p> </note> <p>This action is throttled at 100 transactions per second (TPS).</p>",
      operationId: 'GET_Unsubscribe',
    },
  })
  .post('/#Action=Unsubscribe', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUnsubscribeModel.POST_UnsubscribeQuery,
    headers: ActionUnsubscribeModel.POST_UnsubscribeHeaders,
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
        "<p>Deletes a subscription. If the subscription requires authentication for deletion, only the owner of the subscription or the topic's owner can unsubscribe, and an Amazon Web Services signature is required. If the <code>Unsubscribe</code> call does not require authentication and the requester is not the subscription owner, a final cancellation message is delivered to the endpoint, so that the endpoint owner can easily resubscribe to the topic if the <code>Unsubscribe</code> request was unintended.</p> <note> <p>Amazon SQS queue subscriptions require authentication for deletion. Only the owner of the subscription, or the owner of the topic can unsubscribe using the required Amazon Web Services signature.</p> </note> <p>This action is throttled at 100 transactions per second (TPS).</p>",
      operationId: 'POST_Unsubscribe',
    },
  })
