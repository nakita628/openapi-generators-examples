import { Elysia } from 'elysia'
import {
  ApiErrorSchema,
  ErrorItemSchema,
  ErrorResponseSchema,
  ErrorResponseTypeSchema,
  EventDataSchema,
  EventIdSchema,
  EventTypeNameSchema,
  MetaSchema,
  NotificationSchema,
  NotificationIdSchema,
  NotificationLogSchema,
  NotificationLogIdSchema,
  NotificationOriginSchema,
  NotificationPayloadSchema,
  NotificationReplaySchema,
  NotificationSettingIdSchema,
  NotificationStatusSchema,
  PaginatedMetaSchema,
  PaginationSchema,
  TimestampSchema,
} from '../../components/schemas'
import { NotificationsModel } from './model'

export const notifications = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    ErrorItem: ErrorItemSchema,
    ErrorResponse: ErrorResponseSchema,
    ErrorResponseType: ErrorResponseTypeSchema,
    EventData: EventDataSchema,
    EventId: EventIdSchema,
    EventTypeName: EventTypeNameSchema,
    Meta: MetaSchema,
    Notification: NotificationSchema,
    NotificationId: NotificationIdSchema,
    NotificationLog: NotificationLogSchema,
    NotificationLogId: NotificationLogIdSchema,
    NotificationOrigin: NotificationOriginSchema,
    NotificationPayload: NotificationPayloadSchema,
    NotificationReplay: NotificationReplaySchema,
    NotificationSettingId: NotificationSettingIdSchema,
    NotificationStatus: NotificationStatusSchema,
    PaginatedMeta: PaginatedMetaSchema,
    Pagination: PaginationSchema,
    Timestamp: TimestampSchema,
  })
  .get('/notifications', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: NotificationsModel.listNotificationsQuery,
    headers: NotificationsModel.listNotificationsHeaders,
    response: { 200: NotificationsModel.listNotificationsResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Notifications'],
      summary: 'List notifications',
      description:
        "Returns a paginated list of notifications created in the last 90 days. Use the query parameters to page through results.\n\nNotifications older than 90 days aren't retained.",
      operationId: 'list-notifications',
    },
  })
  .get('/notifications/:notification_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.getNotificationParams,
    response: { 200: NotificationsModel.getNotificationResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Notifications'],
      summary: 'Get a notification',
      description:
        "Returns a notification using its ID.\n\nNotifications older than 90 days aren't retained. If you try to get a notification that's no longer retained, Paddle returns an error.",
      operationId: 'get-notification',
    },
  })
  .get('/notifications/:notification_id/logs', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.listNotificationLogsParams,
    query: NotificationsModel.listNotificationLogsQuery,
    headers: NotificationsModel.listNotificationLogsHeaders,
    response: { 200: NotificationsModel.listNotificationLogsResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Notification logs'],
      summary: 'List logs for a notification',
      description:
        "Returns a paginated list of notification logs for a notification. A log includes information about delivery attempts, including failures.\n\nNotifications older than 90 days aren't retained. If you try to list logs for a notification that's no longer retained, Paddle returns an error.",
      operationId: 'list-notification-logs',
    },
  })
  .post('/notifications/:notification_id/replay', ({ params }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.replayNotificationParams,
    response: { 202: NotificationsModel.replayNotificationResponse202, default: 'ErrorResponse' },
    detail: {
      tags: ['Notifications'],
      summary: 'Replay a notification',
      description:
        "Attempts to resend a `delivered` or `failed` notification using its ID.\n\nPaddle creates a new notification entity for the replay, related to the same `event_id`. Your response includes the new `notification_id` of the created notification.\n\nNotifications older than 90 days aren't retained. If you try to replay a notification that's no longer retained, Paddle returns an error.\n\nOnly notifications with the `origin` of `event` can be replayed. You can't replay a notification created for a replay.",
      operationId: 'replay-notification',
    },
  })
