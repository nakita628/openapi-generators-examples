import { Elysia } from 'elysia'
import {
  CursorSchema,
  ErrorSchema,
  NotificationOverrideWithCursorSchema,
} from '../../components/schemas'
import { NotificationSettingsModel } from './model'

export const notificationSettings = new Elysia()
  .model({
    Cursor: CursorSchema,
    Error: ErrorSchema,
    NotificationOverrideWithCursor: NotificationOverrideWithCursorSchema,
  })
  .get('/notification-settings/owners/:ownerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NotificationSettingsModel.retrieveOwnerNotificationSettingsParams,
    response: {
      200: NotificationSettingsModel.retrieveOwnerNotificationSettingsResponse200,
      401: 'Error',
      406: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Notification Settings'],
      summary: 'Retrieve notification settings',
      description:
        'Retrieve notification settings for the owner with the provided ID.\n\nNote that you provide an owner ID to this endpoint, not the ID for a particular resource.\n',
      operationId: 'retrieve-owner-notification-settings',
    },
  })
  .patch('/notification-settings/owners/:ownerId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NotificationSettingsModel.patchOwnerNotificationSettingsParams,
    body: NotificationSettingsModel.patchOwnerNotificationSettingsBody,
    response: {
      200: NotificationSettingsModel.patchOwnerNotificationSettingsResponse200,
      401: 'Error',
      406: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Notification Settings'],
      summary: 'Update notification settings',
      description: 'Update notification settings for the owner with the provided ID.\n',
      operationId: 'patch-owner-notification-settings',
    },
  })
  .get('/notification-settings/overrides', ({ query }) => { throw new Error('Not implemented') }, {
    query: NotificationSettingsModel.listNotificationOverridesQuery,
    response: {
      200: NotificationSettingsModel.listNotificationOverridesResponse200,
      401: 'Error',
      406: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Notification Settings'],
      summary: 'List notification overrides',
      description:
        'List notification overrides matching the provided filters. If no filters are provided, returns all notification overrides for all workspaces the user belongs to.\n',
      operationId: 'list-notification-overrides',
    },
  })
  .get('/notification-settings/overrides/services/:serviceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NotificationSettingsModel.retrieveServiceNotificationOverridesParams,
    response: {
      200: NotificationSettingsModel.retrieveServiceNotificationOverridesResponse200,
      401: 'Error',
      406: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Notification Settings'],
      summary: 'Retrieve notification override',
      description:
        'Retrieve the notification override for the service with the provided ID.\n\nNote that you provide a service ID to this endpoint, not the ID for a particular override.\n',
      operationId: 'retrieve-service-notification-overrides',
    },
  })
  .patch('/notification-settings/overrides/services/:serviceId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NotificationSettingsModel.patchServiceNotificationOverridesParams,
    body: NotificationSettingsModel.patchServiceNotificationOverridesBody,
    response: {
      200: NotificationSettingsModel.patchServiceNotificationOverridesResponse200,
      401: 'Error',
      406: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Notification Settings'],
      summary: 'Update notification override',
      description: 'Update the notification override for the service with the provided ID.\n',
      operationId: 'patch-service-notification-overrides',
    },
  })
