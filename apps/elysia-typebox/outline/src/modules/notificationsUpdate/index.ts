import { Elysia } from 'elysia'
import {
  AbilitySchema,
  ErrorSchema,
  FileOperationSchema,
  NotificationSchema,
  PolicySchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { NotificationsUpdateModel } from './model'

export const notificationsUpdate = new Elysia()
  .model({
    Ability: AbilitySchema,
    Error: ErrorSchema,
    FileOperation: FileOperationSchema,
    Notification: NotificationSchema,
    Policy: PolicySchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/notifications.update', ({ body }) => { throw new Error('Not implemented') }, {
    body: NotificationsUpdateModel.notificationsUpdateBody,
    response: {
      200: NotificationsUpdateModel.notificationsUpdateResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: NotificationsUpdateModel.notificationsUpdateResponse429,
    },
    detail: {
      tags: ['Notifications'],
      summary: 'Update a notification',
      description:
        'Update a single notification, for example to mark it as viewed or archived by setting the relevant timestamp.',
      operationId: 'notificationsUpdate',
    },
  })
