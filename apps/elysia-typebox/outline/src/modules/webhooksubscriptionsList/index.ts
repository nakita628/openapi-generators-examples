import { Elysia } from 'elysia'
import {
  ErrorSchema,
  PaginationSchema,
  SortingSchema,
  UserSchema,
  UserRoleSchema,
  WebhookSubscriptionSchema,
} from '../../components/schemas'
import { WebhooksubscriptionsListModel } from './model'

export const webhooksubscriptionsList = new Elysia()
  .model({
    Error: ErrorSchema,
    Pagination: PaginationSchema,
    Sorting: SortingSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
    WebhookSubscription: WebhookSubscriptionSchema,
  })
  .post('/webhookSubscriptions.list', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksubscriptionsListModel.webhookSubscriptionsListBody,
    response: {
      200: WebhooksubscriptionsListModel.webhookSubscriptionsListResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: WebhooksubscriptionsListModel.webhookSubscriptionsListResponse429,
    },
    detail: {
      tags: ['WebhookSubscriptions'],
      summary: 'List all webhook subscriptions',
      description:
        'List all webhook subscriptions for the workspace. Only workspace administrators can access this endpoint.',
      operationId: 'webhookSubscriptionsList',
    },
  })
