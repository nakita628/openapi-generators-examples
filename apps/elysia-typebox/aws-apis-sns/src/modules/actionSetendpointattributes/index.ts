import { Elysia, t } from 'elysia'
import { StringSchema } from '../../components/schemas'
import { ActionSetendpointattributesModel } from './model'

export const actionSetendpointattributes = new Elysia()
  .model({ String: StringSchema })
  .get('/#Action=SetEndpointAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetendpointattributesModel.GET_SetEndpointAttributesQuery,
    headers: ActionSetendpointattributesModel.GET_SetEndpointAttributesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Sets the attributes for an endpoint for a device on one of the supported push notification services, such as GCM (Firebase Cloud Messaging) and APNS. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. ',
      operationId: 'GET_SetEndpointAttributes',
    },
  })
  .post('/#Action=SetEndpointAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetendpointattributesModel.POST_SetEndpointAttributesQuery,
    headers: ActionSetendpointattributesModel.POST_SetEndpointAttributesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Sets the attributes for an endpoint for a device on one of the supported push notification services, such as GCM (Firebase Cloud Messaging) and APNS. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. ',
      operationId: 'POST_SetEndpointAttributes',
    },
  })
