import { Elysia } from 'elysia'
import { ErrorSchema, UserSchema, UserRoleSchema } from '../../components/schemas'
import { UsersNotificationsunsubscribeModel } from './model'

export const usersNotificationsunsubscribe = new Elysia()
  .model({ Error: ErrorSchema, User: UserSchema, UserRole: UserRoleSchema })
  .post('/users.notificationsUnsubscribe', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersNotificationsunsubscribeModel.usersNotificationsUnsubscribeBody,
    response: {
      200: UsersNotificationsunsubscribeModel.usersNotificationsUnsubscribeResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: UsersNotificationsunsubscribeModel.usersNotificationsUnsubscribeResponse429,
    },
    detail: {
      tags: ['Users'],
      summary: 'Unsubscribe from a notification type',
      description: 'Disable a specific type of notification for the authenticated user.',
      operationId: 'usersNotificationsUnsubscribe',
    },
  })
