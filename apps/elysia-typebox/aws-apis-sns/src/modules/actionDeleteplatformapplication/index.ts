import { Elysia, t } from 'elysia'
import { ActionDeleteplatformapplicationModel } from './model'

export const actionDeleteplatformapplication = new Elysia()
  .get('/#Action=DeletePlatformApplication', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteplatformapplicationModel.GET_DeletePlatformApplicationQuery,
    headers: ActionDeleteplatformapplicationModel.GET_DeletePlatformApplicationHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes a platform application object for one of the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging). For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. ',
      operationId: 'GET_DeletePlatformApplication',
    },
  })
  .post('/#Action=DeletePlatformApplication', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteplatformapplicationModel.POST_DeletePlatformApplicationQuery,
    headers: ActionDeleteplatformapplicationModel.POST_DeletePlatformApplicationHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes a platform application object for one of the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging). For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. ',
      operationId: 'POST_DeletePlatformApplication',
    },
  })
