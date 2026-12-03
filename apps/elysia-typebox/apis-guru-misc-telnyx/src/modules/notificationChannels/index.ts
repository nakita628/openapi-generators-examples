import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ErrorsSchema,
  NotificationChannelSchema,
  PaginationMetaSchema,
} from '../../components/schemas'
import { NotificationChannelsModel } from './model'

export const notificationChannels = new Elysia()
  .model({
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    NotificationChannel: NotificationChannelSchema,
    PaginationMeta: PaginationMetaSchema,
  })
  .get('/notification_channels', ({ query }) => { throw new Error('Not implemented') }, {
    query: NotificationChannelsModel.listNotificationChannelsQuery,
    response: {
      200: NotificationChannelsModel.listNotificationChannelsResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Notifications'],
      summary: 'List notification channels',
      description: 'List notification channels.',
      operationId: 'listNotificationChannels',
    },
  })
  .post('/notification_channels', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NotificationChannel',
    response: {
      200: NotificationChannelsModel.createNotificationChannelsResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Notifications'],
      summary: 'Create a notification channel',
      description: 'Create a notification channel.',
      operationId: 'createNotificationChannels',
    },
  })
  .get('/notification_channels/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NotificationChannelsModel.retrieveNotificationChannelParams,
    response: {
      200: NotificationChannelsModel.retrieveNotificationChannelResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Notifications'],
      summary: 'Retrieve a notification channel',
      description: 'Retrieve a notification channel.',
      operationId: 'retrieveNotificationChannel',
    },
  })
  .delete('/notification_channels/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NotificationChannelsModel.deleteNotificationChannelParams,
    response: {
      200: NotificationChannelsModel.deleteNotificationChannelResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Notifications'],
      summary: 'Delete a notification channel',
      description: 'Delete a notification channel.',
      operationId: 'deleteNotificationChannel',
    },
  })
  .patch('/notification_channels/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NotificationChannelsModel.updateNotificationChannelParams,
    body: 'NotificationChannel',
    response: {
      200: NotificationChannelsModel.updateNotificationChannelResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Notifications'],
      summary: 'Update a notification channel',
      description: 'Update a notification channel.',
      operationId: 'updateNotificationChannel',
    },
  })
