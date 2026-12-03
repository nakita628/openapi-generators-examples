import { Elysia, t } from 'elysia'
import {
  BlankEnumSchema,
  EventEnumSchema,
  NullEnumSchema,
  PatchedPushNotificationSchema,
  PushNotificationSchema,
  PushNotificationStateEnumSchema,
} from '../../components/schemas'
import { PushNotificationsModel } from './model'

export const pushNotifications = new Elysia()
  .model({
    BlankEnum: BlankEnumSchema,
    EventEnum: EventEnumSchema,
    NullEnum: NullEnumSchema,
    PatchedPushNotification: PatchedPushNotificationSchema,
    PushNotification: PushNotificationSchema,
    PushNotificationStateEnum: PushNotificationStateEnumSchema,
  })
  .get('/push_notifications', ({ query }) => { throw new Error('Not implemented') }, {
    query: PushNotificationsModel.push_notifications_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['push_notifications'],
      operationId: 'push_notifications_list',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/push_notifications', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: PushNotificationsModel.push_notifications_createQuery,
    body: 'PushNotification',
    response: { 201: t.Void() },
    detail: {
      tags: ['push_notifications'],
      operationId: 'push_notifications_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/push_notifications/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PushNotificationsModel.push_notifications_retrieveParams,
    query: PushNotificationsModel.push_notifications_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['push_notifications'],
      operationId: 'push_notifications_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
  .put('/push_notifications/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: PushNotificationsModel.push_notifications_updateParams,
    query: PushNotificationsModel.push_notifications_updateQuery,
    body: 'PushNotification',
    response: { 200: t.Void() },
    detail: {
      tags: ['push_notifications'],
      operationId: 'push_notifications_update',
      security: [{ tokenAuth: [] }],
    },
  })
  .delete('/push_notifications/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PushNotificationsModel.push_notifications_destroyParams,
    query: PushNotificationsModel.push_notifications_destroyQuery,
    response: { 204: t.Void() },
    detail: {
      tags: ['push_notifications'],
      operationId: 'push_notifications_destroy',
      security: [{ tokenAuth: [] }],
    },
  })
  .patch('/push_notifications/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: PushNotificationsModel.push_notifications_partial_updateParams,
    query: PushNotificationsModel.push_notifications_partial_updateQuery,
    body: 'PatchedPushNotification',
    response: { 200: t.Void() },
    detail: {
      tags: ['push_notifications'],
      operationId: 'push_notifications_partial_update',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/push_notifications/:id/resend', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: PushNotificationsModel.push_notifications_resend_createParams,
    query: PushNotificationsModel.push_notifications_resend_createQuery,
    body: 'PushNotification',
    response: { 200: t.Void() },
    detail: {
      tags: ['push_notifications'],
      operationId: 'push_notifications_resend_create',
      security: [{ tokenAuth: [] }],
    },
  })
