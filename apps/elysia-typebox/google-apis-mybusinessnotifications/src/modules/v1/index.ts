import { Elysia } from 'elysia'
import { NotificationSettingSchema } from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({ NotificationSetting: NotificationSettingSchema })
  .get('/v1/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.mybusinessnotificationsAccountsGetNotificationSettingParams,
    query: V1Model.mybusinessnotificationsAccountsGetNotificationSettingQuery,
    response: { 200: 'NotificationSetting' },
    detail: {
      tags: ['accounts'],
      description: 'Returns the pubsub notification settings for the account.',
      operationId: 'mybusinessnotifications.accounts.getNotificationSetting',
    },
  })
  .patch('/v1/:name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.mybusinessnotificationsAccountsUpdateNotificationSettingParams,
    query: V1Model.mybusinessnotificationsAccountsUpdateNotificationSettingQuery,
    body: 'NotificationSetting',
    response: { 200: 'NotificationSetting' },
    detail: {
      tags: ['accounts'],
      description:
        'Sets the pubsub notification setting for the account informing Google which topic to send pubsub notifications for. Use the notification_types field within notification_setting to manipulate the events an account wants to subscribe to. An account will only have one notification setting resource, and only one pubsub topic can be set. To delete the setting, update with an empty notification_types',
      operationId: 'mybusinessnotifications.accounts.updateNotificationSetting',
    },
  })
