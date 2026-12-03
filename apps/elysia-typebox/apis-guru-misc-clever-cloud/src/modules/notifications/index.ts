import { Elysia, t } from 'elysia'
import { NotificationsModel } from './model'

export const notifications = new Elysia()
  .get('/notifications/emailhooks/:ownerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.getNotificationsEmailhooksByOwnerIdParams,
    response: { default: t.Void() },
    detail: {
      tags: ['all'],
      description: 'list created e-mail hooks',
      operationId: 'getNotificationsEmailhooksByOwnerId',
    },
  })
  .post('/notifications/emailhooks/:ownerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.postNotificationsEmailhooksByOwnerIdParams,
    response: { default: t.Void() },
    detail: {
      tags: ['all'],
      description: 'create a hook for e-mail notifications',
      operationId: 'postNotificationsEmailhooksByOwnerId',
    },
  })
  .put('/notifications/emailhooks/:ownerId/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.putNotificationsEmailhooksByOwnerIdIdParams,
    response: { default: t.Void() },
    detail: {
      tags: ['all'],
      description: 'edit an e-mail hook',
      operationId: 'putNotificationsEmailhooksByOwnerId:id',
    },
  })
  .delete('/notifications/emailhooks/:ownerId/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.deleteNotificationsEmailhooksByOwnerIdIdParams,
    response: { default: t.Void() },
    detail: {
      tags: ['all'],
      description: 'delete an e-mail hook',
      operationId: 'deleteNotificationsEmailhooksByOwnerId:id',
    },
  })
  .get('/notifications/info/events', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['all', 'events'],
      description: 'list available events',
      operationId: 'getNotificationsInfoEvents',
    },
  })
  .get('/notifications/info/webhookformats', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['all'],
      description: 'list available webhook formats',
      operationId: 'getNotificationsInfoWebhookformats',
    },
  })
  .get('/notifications/webhooks/:ownerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.getNotificationsWebhooksByOwnerIdParams,
    response: { default: t.Void() },
    detail: {
      tags: ['all'],
      description: 'list created hooks',
      operationId: 'getNotificationsWebhooksByOwnerId',
    },
  })
  .post('/notifications/webhooks/:ownerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.postNotificationsWebhooksByOwnerIdParams,
    response: { default: t.Void() },
    detail: {
      tags: ['all'],
      description: 'create a hook for notifications',
      operationId: 'postNotificationsWebhooksByOwnerId',
    },
  })
  .put('/notifications/webhooks/:ownerId/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.putNotificationsWebhooksByOwnerIdIdParams,
    response: { default: t.Void() },
    detail: {
      tags: ['all'],
      description: 'edit a hook',
      operationId: 'putNotificationsWebhooksByOwnerId:id',
    },
  })
  .delete('/notifications/webhooks/:ownerId/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.deleteNotificationsWebhooksByOwnerIdIdParams,
    response: { default: t.Void() },
    detail: {
      tags: ['all'],
      description: 'delete a hook',
      operationId: 'deleteNotificationsWebhooksByOwnerId:id',
    },
  })
