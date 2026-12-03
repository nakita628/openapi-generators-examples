import { Elysia, t } from 'elysia'
import { ActionCreatevpcendpointconnectionnotificationModel } from './model'

export const actionCreatevpcendpointconnectionnotification = new Elysia()
  .get('/#Action=CreateVpcEndpointConnectionNotification', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionCreatevpcendpointconnectionnotificationModel.GET_CreateVpcEndpointConnectionNotificationQuery,
    headers:
      ActionCreatevpcendpointconnectionnotificationModel.GET_CreateVpcEndpointConnectionNotificationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a connection notification for a specified VPC endpoint or VPC endpoint service. A connection notification notifies you of specific endpoint events. You must create an SNS topic to receive notifications. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Create a Topic</a> in the <i>Amazon Simple Notification Service Developer Guide</i>.</p> <p>You can create a connection notification for interface endpoints only.</p>',
      operationId: 'GET_CreateVpcEndpointConnectionNotification',
    },
  })
  .post('/#Action=CreateVpcEndpointConnectionNotification', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionCreatevpcendpointconnectionnotificationModel.POST_CreateVpcEndpointConnectionNotificationQuery,
    headers:
      ActionCreatevpcendpointconnectionnotificationModel.POST_CreateVpcEndpointConnectionNotificationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a connection notification for a specified VPC endpoint or VPC endpoint service. A connection notification notifies you of specific endpoint events. You must create an SNS topic to receive notifications. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/CreateTopic.html">Create a Topic</a> in the <i>Amazon Simple Notification Service Developer Guide</i>.</p> <p>You can create a connection notification for interface endpoints only.</p>',
      operationId: 'POST_CreateVpcEndpointConnectionNotification',
    },
  })
