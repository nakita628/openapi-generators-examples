import { Elysia, t } from 'elysia'
import { EventNotificationsModel } from './model'

export const eventNotifications = new Elysia().post('/event-notifications', ({ headers }) => { throw new Error('Not implemented') }, {
  headers: EventNotificationsModel.CreateEventNotificationHeaders,
  response: { 202: t.Void() },
  detail: {
    tags: ['Event Notification'],
    summary: 'Send an event notification',
    operationId: 'CreateEventNotification',
  },
})
