import { Elysia, t } from 'elysia'
import { NotificationsSchema, NotificationsUnreadSchema } from '../../components/schemas'
import { NotificationsModel } from './model'

export const notifications = new Elysia()
  .model({ Notifications: NotificationsSchema, NotificationsUnread: NotificationsUnreadSchema })
  .post('/notifications/all/read', ({ query }) => { throw new Error('Not implemented') }, {
    query: NotificationsModel.addNotificationsAllReadQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['notification'],
      summary: 'addNotificationsAllRead()',
      operationId: 'addNotificationsAllRead',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/notifications/:idNotification', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.getNotificationsByIdNotificationParams,
    query: NotificationsModel.getNotificationsByIdNotificationQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['notification'],
      summary: 'getNotificationsByIdNotification()',
      operationId: 'getNotificationsByIdNotification',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/notifications/:idNotification', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.updateNotificationsByIdNotificationParams,
    query: NotificationsModel.updateNotificationsByIdNotificationQuery,
    body: 'Notifications',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['notification'],
      summary: 'updateNotificationsByIdNotification()',
      operationId: 'updateNotificationsByIdNotification',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/notifications/:idNotification/board', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.getNotificationsBoardByIdNotificationParams,
    query: NotificationsModel.getNotificationsBoardByIdNotificationQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['notification'],
      summary: 'getNotificationsBoardByIdNotification()',
      operationId: 'getNotificationsBoardByIdNotification',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/notifications/:idNotification/board/:field', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.getNotificationsBoardByIdNotificationByFieldParams,
    query: NotificationsModel.getNotificationsBoardByIdNotificationByFieldQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['notification'],
      summary: 'getNotificationsBoardByIdNotificationByField()',
      operationId: 'getNotificationsBoardByIdNotificationByField',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/notifications/:idNotification/card', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.getNotificationsCardByIdNotificationParams,
    query: NotificationsModel.getNotificationsCardByIdNotificationQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['notification'],
      summary: 'getNotificationsCardByIdNotification()',
      operationId: 'getNotificationsCardByIdNotification',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/notifications/:idNotification/card/:field', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.getNotificationsCardByIdNotificationByFieldParams,
    query: NotificationsModel.getNotificationsCardByIdNotificationByFieldQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['notification'],
      summary: 'getNotificationsCardByIdNotificationByField()',
      operationId: 'getNotificationsCardByIdNotificationByField',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/notifications/:idNotification/display', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.getNotificationsDisplayByIdNotificationParams,
    query: NotificationsModel.getNotificationsDisplayByIdNotificationQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['notification'],
      summary: 'getNotificationsDisplayByIdNotification()',
      operationId: 'getNotificationsDisplayByIdNotification',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/notifications/:idNotification/entities', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.getNotificationsEntitiesByIdNotificationParams,
    query: NotificationsModel.getNotificationsEntitiesByIdNotificationQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['notification'],
      summary: 'getNotificationsEntitiesByIdNotification()',
      operationId: 'getNotificationsEntitiesByIdNotification',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/notifications/:idNotification/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.getNotificationsListByIdNotificationParams,
    query: NotificationsModel.getNotificationsListByIdNotificationQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['notification'],
      summary: 'getNotificationsListByIdNotification()',
      operationId: 'getNotificationsListByIdNotification',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/notifications/:idNotification/list/:field', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.getNotificationsListByIdNotificationByFieldParams,
    query: NotificationsModel.getNotificationsListByIdNotificationByFieldQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['notification'],
      summary: 'getNotificationsListByIdNotificationByField()',
      operationId: 'getNotificationsListByIdNotificationByField',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/notifications/:idNotification/member', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.getNotificationsMemberByIdNotificationParams,
    query: NotificationsModel.getNotificationsMemberByIdNotificationQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['notification'],
      summary: 'getNotificationsMemberByIdNotification()',
      operationId: 'getNotificationsMemberByIdNotification',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/notifications/:idNotification/member/:field', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.getNotificationsMemberByIdNotificationByFieldParams,
    query: NotificationsModel.getNotificationsMemberByIdNotificationByFieldQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['notification'],
      summary: 'getNotificationsMemberByIdNotificationByField()',
      operationId: 'getNotificationsMemberByIdNotificationByField',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/notifications/:idNotification/memberCreator', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.getNotificationsMemberCreatorByIdNotificationParams,
    query: NotificationsModel.getNotificationsMemberCreatorByIdNotificationQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['notification'],
      summary: 'getNotificationsMemberCreatorByIdNotification()',
      operationId: 'getNotificationsMemberCreatorByIdNotification',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/notifications/:idNotification/memberCreator/:field', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.getNotificationsMemberCreatorByIdNotificationByFieldParams,
    query: NotificationsModel.getNotificationsMemberCreatorByIdNotificationByFieldQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['notification'],
      summary: 'getNotificationsMemberCreatorByIdNotificationByField()',
      operationId: 'getNotificationsMemberCreatorByIdNotificationByField',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/notifications/:idNotification/organization', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.getNotificationsOrganizationByIdNotificationParams,
    query: NotificationsModel.getNotificationsOrganizationByIdNotificationQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['notification'],
      summary: 'getNotificationsOrganizationByIdNotification()',
      operationId: 'getNotificationsOrganizationByIdNotification',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/notifications/:idNotification/organization/:field', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.getNotificationsOrganizationByIdNotificationByFieldParams,
    query: NotificationsModel.getNotificationsOrganizationByIdNotificationByFieldQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['notification'],
      summary: 'getNotificationsOrganizationByIdNotificationByField()',
      operationId: 'getNotificationsOrganizationByIdNotificationByField',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/notifications/:idNotification/unread', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.updateNotificationsUnreadByIdNotificationParams,
    query: NotificationsModel.updateNotificationsUnreadByIdNotificationQuery,
    body: 'NotificationsUnread',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['notification'],
      summary: 'updateNotificationsUnreadByIdNotification()',
      operationId: 'updateNotificationsUnreadByIdNotification',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/notifications/:idNotification/:field', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.getNotificationsByIdNotificationByFieldParams,
    query: NotificationsModel.getNotificationsByIdNotificationByFieldQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['notification'],
      summary: 'getNotificationsByIdNotificationByField()',
      operationId: 'getNotificationsByIdNotificationByField',
    },
  })
