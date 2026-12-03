import { Elysia, t } from 'elysia'
import { ActionConfirmsubscriptionModel } from './model'

export const actionConfirmsubscription = new Elysia()
  .get('/#Action=ConfirmSubscription', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionConfirmsubscriptionModel.GET_ConfirmSubscriptionQuery,
    headers: ActionConfirmsubscriptionModel.GET_ConfirmSubscriptionHeaders,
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
        'Verifies an endpoint owner\'s intent to receive messages by validating the token sent to the endpoint by an earlier <code>Subscribe</code> action. If the token is valid, the action creates a new subscription and returns its Amazon Resource Name (ARN). This call requires an AWS signature only when the <code>AuthenticateOnUnsubscribe</code> flag is set to "true".',
      operationId: 'GET_ConfirmSubscription',
    },
  })
  .post('/#Action=ConfirmSubscription', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionConfirmsubscriptionModel.POST_ConfirmSubscriptionQuery,
    headers: ActionConfirmsubscriptionModel.POST_ConfirmSubscriptionHeaders,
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
        'Verifies an endpoint owner\'s intent to receive messages by validating the token sent to the endpoint by an earlier <code>Subscribe</code> action. If the token is valid, the action creates a new subscription and returns its Amazon Resource Name (ARN). This call requires an AWS signature only when the <code>AuthenticateOnUnsubscribe</code> flag is set to "true".',
      operationId: 'POST_ConfirmSubscription',
    },
  })
