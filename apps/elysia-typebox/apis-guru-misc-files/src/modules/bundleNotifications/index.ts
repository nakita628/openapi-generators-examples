import { Elysia, t } from 'elysia'
import { BundleNotificationEntitySchema } from '../../components/schemas'
import { BundleNotificationsModel } from './model'

export const bundleNotifications = new Elysia()
  .model({ BundleNotificationEntity: BundleNotificationEntitySchema })
  .get('/bundle_notifications', ({ query }) => { throw new Error('Not implemented') }, {
    query: BundleNotificationsModel.GetBundleNotificationsQuery,
    response: {
      200: BundleNotificationsModel.GetBundleNotificationsResponse200,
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
      tags: ['bundle_notifications'],
      summary: 'List Bundle Notifications',
      description: 'List Bundle Notifications',
      operationId: 'GetBundleNotifications',
    },
  })
  .post('/bundle_notifications', ({ body }) => { throw new Error('Not implemented') }, {
    body: BundleNotificationsModel.PostBundleNotificationsBody,
    response: {
      201: 'BundleNotificationEntity',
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
      tags: ['bundle_notifications'],
      summary: 'Create Bundle Notification',
      description: 'Create Bundle Notification',
      operationId: 'PostBundleNotifications',
    },
  })
  .get('/bundle_notifications/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BundleNotificationsModel.GetBundleNotificationsIdParams,
    response: {
      200: 'BundleNotificationEntity',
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
      tags: ['bundle_notifications'],
      summary: 'Show Bundle Notification',
      description: 'Show Bundle Notification',
      operationId: 'GetBundleNotificationsId',
    },
  })
  .delete('/bundle_notifications/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BundleNotificationsModel.DeleteBundleNotificationsIdParams,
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
      tags: ['bundle_notifications'],
      summary: 'Delete Bundle Notification',
      description: 'Delete Bundle Notification',
      operationId: 'DeleteBundleNotificationsId',
    },
  })
  .patch('/bundle_notifications/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BundleNotificationsModel.PatchBundleNotificationsIdParams,
    body: BundleNotificationsModel.PatchBundleNotificationsIdBody,
    response: {
      200: 'BundleNotificationEntity',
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
      tags: ['bundle_notifications'],
      summary: 'Update Bundle Notification',
      description: 'Update Bundle Notification',
      operationId: 'PatchBundleNotificationsId',
    },
  })
