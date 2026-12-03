import { Elysia } from 'elysia'
import { PubsubNotificationSettingsSchema } from '../../components/schemas'
import { PubsubnotificationsettingsModel } from './model'

export const pubsubnotificationsettings = new Elysia()
  .model({ PubsubNotificationSettings: PubsubNotificationSettingsSchema })
  .get('/:cssGroupId/pubsubnotificationsettings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PubsubnotificationsettingsModel.contentPubsubnotificationsettingsGetParams,
    query: PubsubnotificationsettingsModel.contentPubsubnotificationsettingsGetQuery,
    response: { 200: 'PubsubNotificationSettings' },
    detail: {
      tags: ['pubsubnotificationsettings'],
      description: "Retrieves a Merchant Center account's pubsub notification settings.",
      operationId: 'content.pubsubnotificationsettings.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .put('/:cssGroupId/pubsubnotificationsettings', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: PubsubnotificationsettingsModel.contentPubsubnotificationsettingsUpdateParams,
    query: PubsubnotificationsettingsModel.contentPubsubnotificationsettingsUpdateQuery,
    body: 'PubsubNotificationSettings',
    response: { 200: 'PubsubNotificationSettings' },
    detail: {
      tags: ['pubsubnotificationsettings'],
      description:
        "Register a Merchant Center account for pubsub notifications. Note that cloud topic name shouldn't be provided as part of the request.",
      operationId: 'content.pubsubnotificationsettings.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
