import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { NotificationsUpdateAllModel } from './model'

export const notificationsUpdateAll = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/notifications.update_all', ({ body }) => { throw new Error('Not implemented') }, {
    body: NotificationsUpdateAllModel.notificationsUpdateAllBody,
    response: {
      200: NotificationsUpdateAllModel.notificationsUpdateAllResponse200,
      401: 'Error',
      403: 'Error',
      429: NotificationsUpdateAllModel.notificationsUpdateAllResponse429,
    },
    detail: {
      tags: ['Notifications'],
      summary: 'Update all notifications',
      description:
        "Update all of the authenticated user's notifications at once, for example to mark them all as viewed or archived.",
      operationId: 'notificationsUpdateAll',
    },
  })
