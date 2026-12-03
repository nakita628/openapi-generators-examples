import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { SubscriptionsDeleteModel } from './model'

export const subscriptionsDelete = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/subscriptions.delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: SubscriptionsDeleteModel.subscriptionsDeleteBody,
    response: {
      200: SubscriptionsDeleteModel.subscriptionsDeleteResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: SubscriptionsDeleteModel.subscriptionsDeleteResponse429,
    },
    detail: {
      tags: ['Subscriptions'],
      summary: 'Delete a subscription',
      description:
        "Unsubscribe the authenticated user from a document or collection by the subscription's identifier.",
      operationId: 'subscriptionsDelete',
    },
  })
