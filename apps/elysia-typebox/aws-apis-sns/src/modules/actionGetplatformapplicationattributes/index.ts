import { Elysia, t } from 'elysia'
import { ActionGetplatformapplicationattributesModel } from './model'

export const actionGetplatformapplicationattributes = new Elysia()
  .get('/#Action=GetPlatformApplicationAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetplatformapplicationattributesModel.GET_GetPlatformApplicationAttributesQuery,
    headers:
      ActionGetplatformapplicationattributesModel.GET_GetPlatformApplicationAttributesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Retrieves the attributes of the platform application object for the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging). For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. ',
      operationId: 'GET_GetPlatformApplicationAttributes',
    },
  })
  .post('/#Action=GetPlatformApplicationAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetplatformapplicationattributesModel.POST_GetPlatformApplicationAttributesQuery,
    headers:
      ActionGetplatformapplicationattributesModel.POST_GetPlatformApplicationAttributesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Retrieves the attributes of the platform application object for the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging). For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. ',
      operationId: 'POST_GetPlatformApplicationAttributes',
    },
  })
