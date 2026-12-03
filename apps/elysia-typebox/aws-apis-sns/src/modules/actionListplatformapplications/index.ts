import { Elysia, t } from 'elysia'
import { ActionListplatformapplicationsModel } from './model'

export const actionListplatformapplications = new Elysia()
  .get('/#Action=ListPlatformApplications', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListplatformapplicationsModel.GET_ListPlatformApplicationsQuery,
    headers: ActionListplatformapplicationsModel.GET_ListPlatformApplicationsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the platform application objects for the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging). The results for <code>ListPlatformApplications</code> are paginated and return a limited list of applications, up to 100. If additional records are available after the first page results, then a NextToken string will be returned. To receive the next page, you call <code>ListPlatformApplications</code> using the NextToken string received from the previous call. When there are no more records to return, <code>NextToken</code> will be null. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. </p> <p>This action is throttled at 15 transactions per second (TPS).</p>',
      operationId: 'GET_ListPlatformApplications',
    },
  })
  .post('/#Action=ListPlatformApplications', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListplatformapplicationsModel.POST_ListPlatformApplicationsQuery,
    headers: ActionListplatformapplicationsModel.POST_ListPlatformApplicationsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the platform application objects for the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging). The results for <code>ListPlatformApplications</code> are paginated and return a limited list of applications, up to 100. If additional records are available after the first page results, then a NextToken string will be returned. To receive the next page, you call <code>ListPlatformApplications</code> using the NextToken string received from the previous call. When there are no more records to return, <code>NextToken</code> will be null. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. </p> <p>This action is throttled at 15 transactions per second (TPS).</p>',
      operationId: 'POST_ListPlatformApplications',
    },
  })
