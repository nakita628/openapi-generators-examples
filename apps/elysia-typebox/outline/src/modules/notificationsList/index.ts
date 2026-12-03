import { Elysia } from 'elysia'
import {
  AbilitySchema,
  ErrorSchema,
  FileOperationSchema,
  NotificationSchema,
  PaginationSchema,
  PolicySchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { NotificationsListModel } from './model'

export const notificationsList = new Elysia()
  .model({
    Ability: AbilitySchema,
    Error: ErrorSchema,
    FileOperation: FileOperationSchema,
    Notification: NotificationSchema,
    Pagination: PaginationSchema,
    Policy: PolicySchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/notifications.list', ({ body }) => { throw new Error('Not implemented') }, {
    body: NotificationsListModel.notificationsListBody,
    response: {
      200: NotificationsListModel.notificationsListResponse200,
      401: 'Error',
      403: 'Error',
      429: NotificationsListModel.notificationsListResponse429,
    },
    detail: {
      tags: ['Notifications'],
      summary: 'List notifications',
      description:
        "List the authenticated user's notifications, most recent first, optionally filtered by event type or archived status.",
      operationId: 'notificationsList',
    },
  })
