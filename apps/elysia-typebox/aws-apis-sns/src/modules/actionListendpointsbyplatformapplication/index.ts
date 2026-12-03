import { Elysia, t } from 'elysia'
import { ActionListendpointsbyplatformapplicationModel } from './model'

export const actionListendpointsbyplatformapplication = new Elysia()
  .get('/#Action=ListEndpointsByPlatformApplication', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionListendpointsbyplatformapplicationModel.GET_ListEndpointsByPlatformApplicationQuery,
    headers:
      ActionListendpointsbyplatformapplicationModel.GET_ListEndpointsByPlatformApplicationHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the endpoints and endpoint attributes for devices in a supported push notification service, such as GCM (Firebase Cloud Messaging) and APNS. The results for <code>ListEndpointsByPlatformApplication</code> are paginated and return a limited list of endpoints, up to 100. If additional records are available after the first page results, then a NextToken string will be returned. To receive the next page, you call <code>ListEndpointsByPlatformApplication</code> again using the NextToken string received from the previous call. When there are no more records to return, NextToken will be null. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. </p> <p>This action is throttled at 30 transactions per second (TPS).</p>',
      operationId: 'GET_ListEndpointsByPlatformApplication',
    },
  })
  .post('/#Action=ListEndpointsByPlatformApplication', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionListendpointsbyplatformapplicationModel.POST_ListEndpointsByPlatformApplicationQuery,
    headers:
      ActionListendpointsbyplatformapplicationModel.POST_ListEndpointsByPlatformApplicationHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the endpoints and endpoint attributes for devices in a supported push notification service, such as GCM (Firebase Cloud Messaging) and APNS. The results for <code>ListEndpointsByPlatformApplication</code> are paginated and return a limited list of endpoints, up to 100. If additional records are available after the first page results, then a NextToken string will be returned. To receive the next page, you call <code>ListEndpointsByPlatformApplication</code> again using the NextToken string received from the previous call. When there are no more records to return, NextToken will be null. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. </p> <p>This action is throttled at 30 transactions per second (TPS).</p>',
      operationId: 'POST_ListEndpointsByPlatformApplication',
    },
  })
