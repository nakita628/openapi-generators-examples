import { Elysia } from 'elysia'
import {
  ErrorSchema,
  UserSchema,
  UserRoleSchema,
  WebhookSubscriptionSchema,
} from '../../components/schemas'
import { WebhooksubscriptionsCreateModel } from './model'

export const webhooksubscriptionsCreate = new Elysia()
  .model({
    Error: ErrorSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
    WebhookSubscription: WebhookSubscriptionSchema,
  })
  .post('/webhookSubscriptions.create', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksubscriptionsCreateModel.webhookSubscriptionsCreateBody,
    response: {
      200: WebhooksubscriptionsCreateModel.webhookSubscriptionsCreateResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: WebhooksubscriptionsCreateModel.webhookSubscriptionsCreateResponse429,
    },
    detail: {
      tags: ['WebhookSubscriptions'],
      summary: 'Create a webhook subscription',
      description:
        'Create a webhook subscription for the workspace. Only workspace administrators can access this endpoint.',
      operationId: 'webhookSubscriptionsCreate',
    },
  })
