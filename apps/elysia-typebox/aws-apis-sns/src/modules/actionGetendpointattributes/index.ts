import { Elysia, t } from 'elysia'
import { ActionGetendpointattributesModel } from './model'

export const actionGetendpointattributes = new Elysia()
  .get('/#Action=GetEndpointAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetendpointattributesModel.GET_GetEndpointAttributesQuery,
    headers: ActionGetendpointattributesModel.GET_GetEndpointAttributesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Retrieves the endpoint attributes for a device on one of the supported push notification services, such as GCM (Firebase Cloud Messaging) and APNS. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. ',
      operationId: 'GET_GetEndpointAttributes',
    },
  })
  .post('/#Action=GetEndpointAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetendpointattributesModel.POST_GetEndpointAttributesQuery,
    headers: ActionGetendpointattributesModel.POST_GetEndpointAttributesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Retrieves the endpoint attributes for a device on one of the supported push notification services, such as GCM (Firebase Cloud Messaging) and APNS. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. ',
      operationId: 'POST_GetEndpointAttributes',
    },
  })
