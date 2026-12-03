import { Elysia } from 'elysia'
import { ErrorSchema, UserSchema, UserRoleSchema } from '../../components/schemas'
import { UsersNotificationssubscribeModel } from './model'

export const usersNotificationssubscribe = new Elysia()
  .model({ Error: ErrorSchema, User: UserSchema, UserRole: UserRoleSchema })
  .post('/users.notificationsSubscribe', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersNotificationssubscribeModel.usersNotificationsSubscribeBody,
    response: {
      200: UsersNotificationssubscribeModel.usersNotificationsSubscribeResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: UsersNotificationssubscribeModel.usersNotificationsSubscribeResponse429,
    },
    detail: {
      tags: ['Users'],
      summary: 'Subscribe to a notification type',
      description:
        'Enable a specific type of notification for the authenticated user. This controls which events the user receives email and in-app notifications for.',
      operationId: 'usersNotificationsSubscribe',
    },
  })
