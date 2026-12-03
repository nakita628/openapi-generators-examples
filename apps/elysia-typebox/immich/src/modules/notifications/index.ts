import { Elysia, t } from 'elysia'
import {
  NotificationDeleteAllDtoSchema,
  NotificationDtoSchema,
  NotificationLevelSchema,
  NotificationTypeSchema,
  NotificationUpdateAllDtoSchema,
  NotificationUpdateDtoSchema,
} from '../../components/schemas'
import { NotificationsModel } from './model'

export const notifications = new Elysia()
  .model({
    NotificationDeleteAllDto: NotificationDeleteAllDtoSchema,
    NotificationDto: NotificationDtoSchema,
    NotificationLevel: NotificationLevelSchema,
    NotificationType: NotificationTypeSchema,
    NotificationUpdateAllDto: NotificationUpdateAllDtoSchema,
    NotificationUpdateDto: NotificationUpdateDtoSchema,
  })
  .get('/notifications', ({ query }) => { throw new Error('Not implemented') }, {
    query: NotificationsModel.getNotificationsQuery,
    response: { 200: NotificationsModel.getNotificationsResponse200 },
    detail: {
      tags: ['Notifications'],
      summary: 'Retrieve notifications',
      description: 'Retrieve a list of notifications.',
      operationId: 'getNotifications',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .put('/notifications', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NotificationUpdateAllDto',
    response: { 204: t.Void() },
    detail: {
      tags: ['Notifications'],
      summary: 'Update notifications',
      description:
        'Update a list of notifications. Allows to bulk-set the read status of notifications.',
      operationId: 'updateNotifications',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/notifications', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NotificationDeleteAllDto',
    response: { 204: t.Void() },
    detail: {
      tags: ['Notifications'],
      summary: 'Delete notifications',
      description: 'Delete a list of notifications at once.',
      operationId: 'deleteNotifications',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/notifications/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.getNotificationParams,
    response: { 200: 'NotificationDto' },
    detail: {
      tags: ['Notifications'],
      summary: 'Get a notification',
      description: 'Retrieve a specific notification identified by id.',
      operationId: 'getNotification',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .put('/notifications/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.updateNotificationParams,
    body: 'NotificationUpdateDto',
    response: { 200: 'NotificationDto' },
    detail: {
      tags: ['Notifications'],
      summary: 'Update a notification',
      description: 'Update a specific notification to set its read status.',
      operationId: 'updateNotification',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/notifications/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.deleteNotificationParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Notifications'],
      summary: 'Delete a notification',
      description: 'Delete a specific notification.',
      operationId: 'deleteNotification',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
