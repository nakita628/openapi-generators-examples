import { Elysia, t } from 'elysia'
import { NotificationEntitySchema } from '../../components/schemas'
import { NotificationsModel } from './model'

export const notifications = new Elysia()
  .model({ NotificationEntity: NotificationEntitySchema })
  .get('/notifications', ({ query }) => { throw new Error('Not implemented') }, {
    query: NotificationsModel.GetNotificationsQuery,
    response: {
      200: NotificationsModel.GetNotificationsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['notifications'],
      summary: 'List Notifications',
      description: 'List Notifications',
      operationId: 'GetNotifications',
    },
  })
  .post('/notifications', ({ body }) => { throw new Error('Not implemented') }, {
    body: NotificationsModel.PostNotificationsBody,
    response: {
      201: 'NotificationEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['notifications'],
      summary: 'Create Notification',
      description: 'Create Notification',
      operationId: 'PostNotifications',
    },
  })
  .get('/notifications/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.GetNotificationsIdParams,
    response: {
      200: 'NotificationEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['notifications'],
      summary: 'Show Notification',
      description: 'Show Notification',
      operationId: 'GetNotificationsId',
    },
  })
  .delete('/notifications/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.DeleteNotificationsIdParams,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['notifications'],
      summary: 'Delete Notification',
      description: 'Delete Notification',
      operationId: 'DeleteNotificationsId',
    },
  })
  .patch('/notifications/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.PatchNotificationsIdParams,
    body: NotificationsModel.PatchNotificationsIdBody,
    response: {
      200: 'NotificationEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['notifications'],
      summary: 'Update Notification',
      description: 'Update Notification',
      operationId: 'PatchNotificationsId',
    },
  })
