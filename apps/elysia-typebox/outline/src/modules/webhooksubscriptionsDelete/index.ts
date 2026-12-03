import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { WebhooksubscriptionsDeleteModel } from './model'

export const webhooksubscriptionsDelete = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/webhookSubscriptions.delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksubscriptionsDeleteModel.webhookSubscriptionsDeleteBody,
    response: {
      200: WebhooksubscriptionsDeleteModel.webhookSubscriptionsDeleteResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: WebhooksubscriptionsDeleteModel.webhookSubscriptionsDeleteResponse429,
    },
    detail: {
      tags: ['WebhookSubscriptions'],
      summary: 'Delete a webhook subscription',
      description:
        'Delete a webhook subscription. Only workspace administrators can access this endpoint.',
      operationId: 'webhookSubscriptionsDelete',
    },
  })
