import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AssessmentNameSchema,
  ControlSetIdSchema,
  InternalServerExceptionSchema,
  ListNotificationsResponseSchema,
  NonEmptyStringSchema,
  NotificationSchema,
  NotificationsSchema,
  TimestampSchema,
  TimestampUUIDSchema,
  TokenSchema,
  UUIDSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { NotificationsModel } from './model'

export const notifications = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AssessmentName: AssessmentNameSchema,
    ControlSetId: ControlSetIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListNotificationsResponse: ListNotificationsResponseSchema,
    NonEmptyString: NonEmptyStringSchema,
    Notification: NotificationSchema,
    Notifications: NotificationsSchema,
    Timestamp: TimestampSchema,
    TimestampUUID: TimestampUUIDSchema,
    Token: TokenSchema,
    UUID: UUIDSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/notifications', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: NotificationsModel.ListNotificationsQuery,
    headers: NotificationsModel.ListNotificationsHeaders,
    response: {
      200: 'ListNotificationsResponse',
      480: 'AccessDeniedException',
      481: 'ValidationException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: ' Returns a list of all Audit Manager notifications. ',
      operationId: 'ListNotifications',
    },
  })
