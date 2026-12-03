import { Elysia } from 'elysia'
import {
  NotificationBatchRequestSchema,
  NotificationPostRequestSchema,
  NotificationResponseSchema,
  NotificationSingleRequestSchema,
  PinterestLibErrorSchema,
} from '../../components/schemas'
import { NotificationsModel } from './model'

export const notifications = new Elysia()
  .model({
    NotificationBatchRequest: NotificationBatchRequestSchema,
    NotificationPostRequest: NotificationPostRequestSchema,
    NotificationResponse: NotificationResponseSchema,
    NotificationSingleRequest: NotificationSingleRequestSchema,
    PinterestLibError: PinterestLibErrorSchema,
  })
  .post('/notifications', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NotificationPostRequest',
    response: {
      200: 'NotificationResponse',
      400: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['notification'],
      summary: 'Receive notifications from external partners.',
      description:
        "Used by third-party partners to send notifications to Pinterest. These notifications could be specific for your use-case or generic notification that are accepted by Pinterests' systems. This API is gated and you need to request access to this feature.",
      operationId: 'notification/post',
      security: [
        { pinterest_oauth2: ['user_accounts:read'] },
        { client_credentials: ['user_accounts:read'] },
      ],
    },
  })
