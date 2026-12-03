import { Elysia, t } from 'elysia'
import { StringSchema } from '../../components/schemas'
import { ActionSetplatformapplicationattributesModel } from './model'

export const actionSetplatformapplicationattributes = new Elysia()
  .model({ String: StringSchema })
  .get('/#Action=SetPlatformApplicationAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetplatformapplicationattributesModel.GET_SetPlatformApplicationAttributesQuery,
    headers:
      ActionSetplatformapplicationattributesModel.GET_SetPlatformApplicationAttributesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Sets the attributes of the platform application object for the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging). For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. For information on configuring attributes for message delivery status, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-msg-status.html">Using Amazon SNS Application Attributes for Message Delivery Status</a>. ',
      operationId: 'GET_SetPlatformApplicationAttributes',
    },
  })
  .post('/#Action=SetPlatformApplicationAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetplatformapplicationattributesModel.POST_SetPlatformApplicationAttributesQuery,
    headers:
      ActionSetplatformapplicationattributesModel.POST_SetPlatformApplicationAttributesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Sets the attributes of the platform application object for the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging). For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. For information on configuring attributes for message delivery status, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-msg-status.html">Using Amazon SNS Application Attributes for Message Delivery Status</a>. ',
      operationId: 'POST_SetPlatformApplicationAttributes',
    },
  })
