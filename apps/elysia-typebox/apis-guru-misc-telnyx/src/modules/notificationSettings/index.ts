import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ErrorsSchema,
  NotificationSettingSchema,
  PaginationMetaSchema,
} from '../../components/schemas'
import { NotificationSettingsModel } from './model'

export const notificationSettings = new Elysia()
  .model({
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    NotificationSetting: NotificationSettingSchema,
    PaginationMeta: PaginationMetaSchema,
  })
  .get('/notification_settings', ({ query }) => { throw new Error('Not implemented') }, {
    query: NotificationSettingsModel.listNotificationSettingsQuery,
    response: {
      200: NotificationSettingsModel.listNotificationSettingsResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Notifications'],
      summary: 'List notification settings',
      description: 'List notification settings.',
      operationId: 'listNotificationSettings',
    },
  })
  .post('/notification_settings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NotificationSetting',
    response: {
      200: NotificationSettingsModel.createNotificationSettingResponse200,
      201: NotificationSettingsModel.createNotificationSettingResponse201,
      default: 'Errors',
    },
    detail: {
      tags: ['Notifications'],
      summary: 'Add a Notification Setting',
      description: 'Add a notification setting.',
      operationId: 'createNotificationSetting',
    },
  })
  .get('/notification_settings/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NotificationSettingsModel.retrieveNotificationSettingParams,
    response: {
      200: NotificationSettingsModel.retrieveNotificationSettingResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Notifications'],
      summary: 'Retrieve a notification setting',
      description: 'Retrieve a notification setting.',
      operationId: 'retrieveNotificationSetting',
    },
  })
  .delete('/notification_settings/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NotificationSettingsModel.deleteNotificationSettingParams,
    response: {
      200: NotificationSettingsModel.deleteNotificationSettingResponse200,
      201: NotificationSettingsModel.deleteNotificationSettingResponse201,
      default: 'Errors',
    },
    detail: {
      tags: ['Notifications'],
      summary: 'Delete a notification setting',
      description: 'Delete a notification setting.',
      operationId: 'deleteNotificationSetting',
    },
  })
