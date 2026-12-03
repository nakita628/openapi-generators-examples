import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ErrorsSchema,
  NotificationProfileSchema,
  PaginationMetaSchema,
} from '../../components/schemas'
import { NotificationProfilesModel } from './model'

export const notificationProfiles = new Elysia()
  .model({
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    NotificationProfile: NotificationProfileSchema,
    PaginationMeta: PaginationMetaSchema,
  })
  .get('/notification_profiles', ({ query }) => { throw new Error('Not implemented') }, {
    query: NotificationProfilesModel.findNotificationsProfilesQuery,
    response: {
      200: NotificationProfilesModel.findNotificationsProfilesResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Notifications'],
      summary: 'List all Notifications Profiles',
      description: 'Returns a list of your notifications profiles.',
      operationId: 'findNotificationsProfiles',
    },
  })
  .post('/notification_profiles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NotificationProfile',
    response: {
      200: NotificationProfilesModel.createNotificationProfileResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Notifications'],
      summary: 'Create a notification profile',
      description: 'Create a notification profile.',
      operationId: 'createNotificationProfile',
    },
  })
  .get('/notification_profiles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NotificationProfilesModel.retrieveNotificationProfileParams,
    response: {
      200: NotificationProfilesModel.retrieveNotificationProfileResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Notifications'],
      summary: 'Retrieve a notification profile',
      description: 'Retrieve a notification profile.',
      operationId: 'retrieveNotificationProfile',
    },
  })
  .delete('/notification_profiles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NotificationProfilesModel.deleteNotificationProfileParams,
    response: {
      200: NotificationProfilesModel.deleteNotificationProfileResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Notifications'],
      summary: 'Delete a notification profile',
      description: 'Delete a notification profile.',
      operationId: 'deleteNotificationProfile',
    },
  })
  .patch('/notification_profiles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NotificationProfilesModel.updateNotificationProfileParams,
    body: 'NotificationProfile',
    response: {
      200: NotificationProfilesModel.updateNotificationProfileResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Notifications'],
      summary: 'Update a notification profile',
      description: 'Update a notification profile.',
      operationId: 'updateNotificationProfile',
    },
  })
