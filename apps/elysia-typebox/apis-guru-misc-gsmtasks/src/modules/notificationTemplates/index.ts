import { Elysia, t } from 'elysia'
import {
  BlankEnumSchema,
  EventEnumSchema,
  NotificationTemplateSchema,
  NullEnumSchema,
  PatchedNotificationTemplateSchema,
  RecipientEnumSchema,
  RenderRequestSchema,
  TaskCategoryEnumSchema,
  TaskStateEnumSchema,
} from '../../components/schemas'
import { NotificationTemplatesModel } from './model'

export const notificationTemplates = new Elysia()
  .model({
    BlankEnum: BlankEnumSchema,
    EventEnum: EventEnumSchema,
    NotificationTemplate: NotificationTemplateSchema,
    NullEnum: NullEnumSchema,
    PatchedNotificationTemplate: PatchedNotificationTemplateSchema,
    RecipientEnum: RecipientEnumSchema,
    RenderRequest: RenderRequestSchema,
    TaskCategoryEnum: TaskCategoryEnumSchema,
    TaskStateEnum: TaskStateEnumSchema,
  })
  .get('/notification_templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: NotificationTemplatesModel.notification_templates_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['notification_templates'],
      operationId: 'notification_templates_list',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/notification_templates', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: NotificationTemplatesModel.notification_templates_createQuery,
    body: 'NotificationTemplate',
    response: { 201: t.Void() },
    detail: {
      tags: ['notification_templates'],
      operationId: 'notification_templates_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/notification_templates/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NotificationTemplatesModel.notification_templates_retrieveParams,
    query: NotificationTemplatesModel.notification_templates_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['notification_templates'],
      operationId: 'notification_templates_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
  .put('/notification_templates/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: NotificationTemplatesModel.notification_templates_updateParams,
    query: NotificationTemplatesModel.notification_templates_updateQuery,
    body: 'NotificationTemplate',
    response: { 200: t.Void() },
    detail: {
      tags: ['notification_templates'],
      operationId: 'notification_templates_update',
      security: [{ tokenAuth: [] }],
    },
  })
  .delete('/notification_templates/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NotificationTemplatesModel.notification_templates_destroyParams,
    query: NotificationTemplatesModel.notification_templates_destroyQuery,
    response: { 204: t.Void() },
    detail: {
      tags: ['notification_templates'],
      operationId: 'notification_templates_destroy',
      security: [{ tokenAuth: [] }],
    },
  })
  .patch('/notification_templates/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: NotificationTemplatesModel.notification_templates_partial_updateParams,
    query: NotificationTemplatesModel.notification_templates_partial_updateQuery,
    body: 'PatchedNotificationTemplate',
    response: { 200: t.Void() },
    detail: {
      tags: ['notification_templates'],
      operationId: 'notification_templates_partial_update',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/notification_templates/:id/render', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: NotificationTemplatesModel.notification_templates_render_createParams,
    query: NotificationTemplatesModel.notification_templates_render_createQuery,
    body: 'RenderRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['notification_templates'],
      operationId: 'notification_templates_render_create',
      security: [{ tokenAuth: [] }],
    },
  })
