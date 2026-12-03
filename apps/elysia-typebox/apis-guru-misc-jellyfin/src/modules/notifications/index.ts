import { Elysia, t } from 'elysia'
import {
  NameIdPairSchema,
  NotificationDtoSchema,
  NotificationLevelSchema,
  NotificationResultDtoSchema,
  NotificationTypeInfoSchema,
  NotificationsSummaryDtoSchema,
} from '../../components/schemas'
import { NotificationsModel } from './model'

export const notifications = new Elysia()
  .model({
    NameIdPair: NameIdPairSchema,
    NotificationDto: NotificationDtoSchema,
    NotificationLevel: NotificationLevelSchema,
    NotificationResultDto: NotificationResultDtoSchema,
    NotificationTypeInfo: NotificationTypeInfoSchema,
    NotificationsSummaryDto: NotificationsSummaryDtoSchema,
  })
  .post('/Notifications/Admin', ({ query }) => { throw new Error('Not implemented') }, {
    query: NotificationsModel.CreateAdminNotificationQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Notifications'],
      summary: 'Sends a notification to all admins.',
      operationId: 'CreateAdminNotification',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Notifications/Services', () => { throw new Error('Not implemented') }, {
    response: {
      200: NotificationsModel.GetNotificationServicesResponse200,
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Notifications'],
      summary: 'Gets notification services.',
      operationId: 'GetNotificationServices',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Notifications/Types', () => { throw new Error('Not implemented') }, {
    response: {
      200: NotificationsModel.GetNotificationTypesResponse200,
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Notifications'],
      summary: 'Gets notification types.',
      operationId: 'GetNotificationTypes',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Notifications/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.GetNotificationsParams,
    response: { 200: 'NotificationResultDto', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Notifications'],
      summary: "Gets a user's notifications.",
      operationId: 'GetNotifications',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Notifications/:userId/Read', ({ params }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.SetReadParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Notifications'],
      summary: 'Sets notifications as read.',
      operationId: 'SetRead',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Notifications/:userId/Summary', ({ params }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.GetNotificationsSummaryParams,
    response: { 200: 'NotificationsSummaryDto', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Notifications'],
      summary: "Gets a user's notification summary.",
      operationId: 'GetNotificationsSummary',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Notifications/:userId/Unread', ({ params }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.SetUnreadParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Notifications'],
      summary: 'Sets notifications as unread.',
      operationId: 'SetUnread',
      security: [{ CustomAuthentication: [] }],
    },
  })
