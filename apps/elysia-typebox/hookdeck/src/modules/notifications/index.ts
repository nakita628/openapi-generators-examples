import { Elysia } from 'elysia'
import { ToggleWebhookNotificationsSchema, TopicsValueSchema } from '../../components/schemas'
import { NotificationsModel } from './model'

export const notifications = new Elysia()
  .model({
    ToggleWebhookNotifications: ToggleWebhookNotificationsSchema,
    TopicsValue: TopicsValueSchema,
  })
  .put('/notifications/webhooks', ({ body }) => { throw new Error('Not implemented') }, {
    body: NotificationsModel.toggleWebhookNotificationsBody,
    response: { 200: 'ToggleWebhookNotifications' },
    detail: {
      tags: ['Notifications'],
      summary: 'Toggle webhook notifications for the project',
      operationId: 'toggleWebhookNotifications',
    },
  })
