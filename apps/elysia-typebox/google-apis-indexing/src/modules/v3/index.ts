import { Elysia } from 'elysia'
import {
  PublishUrlNotificationResponseSchema,
  UrlNotificationSchema,
  UrlNotificationMetadataSchema,
} from '../../components/schemas'
import { V3Model } from './model'

export const v3 = new Elysia()
  .model({
    PublishUrlNotificationResponse: PublishUrlNotificationResponseSchema,
    UrlNotification: UrlNotificationSchema,
    UrlNotificationMetadata: UrlNotificationMetadataSchema,
  })
  .get('/v3/urlNotifications/metadata', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.indexingUrlNotificationsGetMetadataQuery,
    response: { 200: 'UrlNotificationMetadata' },
    detail: {
      tags: ['urlNotifications'],
      description:
        'Gets metadata about a Web Document. This method can _only_ be used to query URLs that were previously seen in successful Indexing API notifications. Includes the latest `UrlNotification` received via this API.',
      operationId: 'indexing.urlNotifications.getMetadata',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/indexing'],
          Oauth2c: ['https://www.googleapis.com/auth/indexing'],
        },
      ],
    },
  })
  .post('/v3/urlNotifications:publish', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V3Model.indexingUrlNotificationsPublishQuery,
    body: 'UrlNotification',
    response: { 200: 'PublishUrlNotificationResponse' },
    detail: {
      tags: ['urlNotifications'],
      description: 'Notifies that a URL has been updated or deleted.',
      operationId: 'indexing.urlNotifications.publish',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/indexing'],
          Oauth2c: ['https://www.googleapis.com/auth/indexing'],
        },
      ],
    },
  })
