import { Elysia, t } from 'elysia'
import {
  AssigneeProximityEnumSchema,
  BlankEnumSchema,
  EventEnumSchema,
  MethodEnumSchema,
  NotificationSchema,
  NullEnumSchema,
  RecipientEnumSchema,
  TaskStateEnumSchema,
} from '../../components/schemas'
import { NotificationsModel } from './model'

export const notifications = new Elysia()
  .model({
    AssigneeProximityEnum: AssigneeProximityEnumSchema,
    BlankEnum: BlankEnumSchema,
    EventEnum: EventEnumSchema,
    MethodEnum: MethodEnumSchema,
    Notification: NotificationSchema,
    NullEnum: NullEnumSchema,
    RecipientEnum: RecipientEnumSchema,
    TaskStateEnum: TaskStateEnumSchema,
  })
  .get('/notifications', ({ query }) => { throw new Error('Not implemented') }, {
    query: NotificationsModel.notifications_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['notifications'],
      operationId: 'notifications_list',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/notifications', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: NotificationsModel.notifications_createQuery,
    body: 'Notification',
    response: { 201: t.Void() },
    detail: {
      tags: ['notifications'],
      operationId: 'notifications_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/notifications/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.notifications_retrieveParams,
    query: NotificationsModel.notifications_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['notifications'],
      operationId: 'notifications_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
