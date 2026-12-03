import { Elysia, t } from 'elysia'
import {
  ApiErrorSchema,
  ErrorItemSchema,
  ErrorResponseSchema,
  ErrorResponseTypeSchema,
  EventTypeSchema,
  EventTypeNameSchema,
  MetaSchema,
  NotificationSettingSchema,
  NotificationSettingCreateSchema,
  NotificationSettingIdSchema,
  NotificationSettingTrafficSourceSchema,
  NotificationSettingTypeSchema,
  NotificationSettingUpdateSchema,
  PaginatedMetaSchema,
  PaginationSchema,
} from '../../components/schemas'
import { NotificationSettingsModel } from './model'

export const notificationSettings = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    ErrorItem: ErrorItemSchema,
    ErrorResponse: ErrorResponseSchema,
    ErrorResponseType: ErrorResponseTypeSchema,
    EventType: EventTypeSchema,
    EventTypeName: EventTypeNameSchema,
    Meta: MetaSchema,
    NotificationSetting: NotificationSettingSchema,
    NotificationSettingCreate: NotificationSettingCreateSchema,
    NotificationSettingId: NotificationSettingIdSchema,
    NotificationSettingTrafficSource: NotificationSettingTrafficSourceSchema,
    NotificationSettingType: NotificationSettingTypeSchema,
    NotificationSettingUpdate: NotificationSettingUpdateSchema,
    PaginatedMeta: PaginatedMetaSchema,
    Pagination: PaginationSchema,
  })
  .get('/notification-settings', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: NotificationSettingsModel.listNotificationSettingsQuery,
    headers: NotificationSettingsModel.listNotificationSettingsHeaders,
    response: {
      200: NotificationSettingsModel.listNotificationSettingsResponse200,
      default: 'ErrorResponse',
    },
    detail: {
      tags: ['Notification settings'],
      summary: 'List notification settings',
      description: 'Returns a paginated list of notification settings (notification destinations).',
      operationId: 'list-notification-settings',
    },
  })
  .post('/notification-settings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NotificationSettingCreate',
    response: {
      201: NotificationSettingsModel.createNotificationSettingResponse201,
      default: 'ErrorResponse',
    },
    detail: {
      tags: ['Notification settings'],
      summary: 'Create a notification setting',
      description:
        "Creates a new notification setting (notification destination).\n\nPass an array of event type names to `subscribed_events` to say which events you'd like to subscribe to. Paddle responds with the full event type object for each event type.\n\nIf successful, your response includes a copy of the new notification setting entity. Use the returned `endpoint_secret_key` for webhook signature verification.",
      operationId: 'create-notification-setting',
    },
  })
  .get('/notification-settings/:notification_setting_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NotificationSettingsModel.getNotificationSettingParams,
    response: {
      200: NotificationSettingsModel.getNotificationSettingResponse200,
      default: 'ErrorResponse',
    },
    detail: {
      tags: ['Notification settings'],
      summary: 'Get a notification setting',
      description: 'Returns a notification setting (notification destination) using its ID.',
      operationId: 'get-notification-setting',
    },
  })
  .delete('/notification-settings/:notification_setting_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NotificationSettingsModel.deleteNotificationSettingParams,
    response: { 204: t.Void(), default: 'ErrorResponse' },
    detail: {
      tags: ['Notification settings'],
      summary: 'Delete a notification setting',
      description:
        "Deletes a notification setting (notification destination) using its ID.\n\nWhen you delete a notification setting, it's permanently removed from your account. Paddle stops sending events to your destination, and you'll lose access to all the logs for this notification setting.\n\nThere's no way to recover a deleted notification setting. Deactivate a notification setting using the update notification setting operation if you'll need access to the logs or want to reactivate later on.",
      operationId: 'delete-notification-setting',
    },
  })
  .patch('/notification-settings/:notification_setting_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NotificationSettingsModel.updateNotificationSettingParams,
    body: 'NotificationSettingUpdate',
    response: {
      200: NotificationSettingsModel.updateNotificationSettingResponse200,
      default: 'ErrorResponse',
    },
    detail: {
      tags: ['Notification settings'],
      summary: 'Update a notification setting',
      description:
        "Updates a notification setting (notification destination) using its ID.\n\nWhen updating subscribed events, send the complete list of event types that you'd like to subscribe to — including existing event types. If you omit event types, they're removed from the notification setting.\n\nYou only need to pass an event type name. Paddle responds with the full event type object for each event type.\n\nIf successful, your response includes a copy of the updated notification setting entity.",
      operationId: 'update-notification-setting',
    },
  })
