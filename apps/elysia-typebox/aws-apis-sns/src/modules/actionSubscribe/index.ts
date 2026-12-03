import { Elysia, t } from 'elysia'
import { AttributeValueSchema } from '../../components/schemas'
import { ActionSubscribeModel } from './model'

export const actionSubscribe = new Elysia()
  .model({ AttributeValue: AttributeValueSchema })
  .get('/#Action=Subscribe', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSubscribeModel.GET_SubscribeQuery,
    headers: ActionSubscribeModel.GET_SubscribeHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Subscribes an endpoint to an Amazon SNS topic. If the endpoint type is HTTP/S or email, or if the endpoint and the topic are not in the same Amazon Web Services account, the endpoint owner must run the <code>ConfirmSubscription</code> action to confirm the subscription.</p> <p>You call the <code>ConfirmSubscription</code> action with the token from the subscription response. Confirmation tokens are valid for three days.</p> <p>This action is throttled at 100 transactions per second (TPS).</p>',
      operationId: 'GET_Subscribe',
    },
  })
  .post('/#Action=Subscribe', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSubscribeModel.POST_SubscribeQuery,
    headers: ActionSubscribeModel.POST_SubscribeHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Subscribes an endpoint to an Amazon SNS topic. If the endpoint type is HTTP/S or email, or if the endpoint and the topic are not in the same Amazon Web Services account, the endpoint owner must run the <code>ConfirmSubscription</code> action to confirm the subscription.</p> <p>You call the <code>ConfirmSubscription</code> action with the token from the subscription response. Confirmation tokens are valid for three days.</p> <p>This action is throttled at 100 transactions per second (TPS).</p>',
      operationId: 'POST_Subscribe',
    },
  })
