import { Elysia } from 'elysia'
import {
  ErrorSchema,
  UserSchema,
  UserRoleSchema,
  WebhookSubscriptionSchema,
} from '../../components/schemas'
import { WebhooksubscriptionsUpdateModel } from './model'

export const webhooksubscriptionsUpdate = new Elysia()
  .model({
    Error: ErrorSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
    WebhookSubscription: WebhookSubscriptionSchema,
  })
  .post('/webhookSubscriptions.update', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksubscriptionsUpdateModel.webhookSubscriptionsUpdateBody,
    response: {
      200: WebhooksubscriptionsUpdateModel.webhookSubscriptionsUpdateResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: WebhooksubscriptionsUpdateModel.webhookSubscriptionsUpdateResponse429,
    },
    detail: {
      tags: ['WebhookSubscriptions'],
      summary: 'Update a webhook subscription',
      description:
        'Update an existing webhook subscription. Updating a disabled subscription enables it again. Only workspace administrators can access this endpoint.',
      operationId: 'webhookSubscriptionsUpdate',
    },
  })
