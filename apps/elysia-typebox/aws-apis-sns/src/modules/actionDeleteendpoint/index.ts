import { Elysia, t } from 'elysia'
import { ActionDeleteendpointModel } from './model'

export const actionDeleteendpoint = new Elysia()
  .get('/#Action=DeleteEndpoint', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteendpointModel.GET_DeleteEndpointQuery,
    headers: ActionDeleteendpointModel.GET_DeleteEndpointHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the endpoint for a device and mobile app from Amazon SNS. This action is idempotent. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. </p> <p>When you delete an endpoint that is also subscribed to a topic, then you must also unsubscribe the endpoint from the topic.</p>',
      operationId: 'GET_DeleteEndpoint',
    },
  })
  .post('/#Action=DeleteEndpoint', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteendpointModel.POST_DeleteEndpointQuery,
    headers: ActionDeleteendpointModel.POST_DeleteEndpointHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the endpoint for a device and mobile app from Amazon SNS. This action is idempotent. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. </p> <p>When you delete an endpoint that is also subscribed to a topic, then you must also unsubscribe the endpoint from the topic.</p>',
      operationId: 'POST_DeleteEndpoint',
    },
  })
