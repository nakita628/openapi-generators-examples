import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ErrorsSchema,
  NotificationEventConditionSchema,
  PaginationMetaSchema,
} from '../../components/schemas'
import { NotificationEventConditionsModel } from './model'

export const notificationEventConditions = new Elysia()
  .model({
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    NotificationEventCondition: NotificationEventConditionSchema,
    PaginationMeta: PaginationMetaSchema,
  })
  .get('/notification_event_conditions', ({ query }) => { throw new Error('Not implemented') }, {
    query: NotificationEventConditionsModel.findNotificationsEventsConditionsQuery,
    response: {
      200: NotificationEventConditionsModel.findNotificationsEventsConditionsResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Notifications'],
      summary: 'List all Notifications Events Conditions',
      description: 'Returns a list of your notifications events conditions.',
      operationId: 'findNotificationsEventsConditions',
    },
  })
