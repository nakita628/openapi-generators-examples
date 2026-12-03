import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ErrorsSchema,
  NotificationEventSchema,
  PaginationMetaSchema,
} from '../../components/schemas'
import { NotificationEventsModel } from './model'

export const notificationEvents = new Elysia()
  .model({
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    NotificationEvent: NotificationEventSchema,
    PaginationMeta: PaginationMetaSchema,
  })
  .get('/notification_events', ({ query }) => { throw new Error('Not implemented') }, {
    query: NotificationEventsModel.findNotificationsEventsQuery,
    response: {
      200: NotificationEventsModel.findNotificationsEventsResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Notifications'],
      summary: 'List all Notifications Events',
      description: 'Returns a list of your notifications events.',
      operationId: 'findNotificationsEvents',
    },
  })
