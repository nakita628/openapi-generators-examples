import { Elysia, t } from 'elysia'
import { ActionDescribefleethistoryModel } from './model'

export const actionDescribefleethistory = new Elysia()
  .get('/#Action=DescribeFleetHistory', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribefleethistoryModel.GET_DescribeFleetHistoryQuery,
    headers: ActionDescribefleethistoryModel.GET_DescribeFleetHistoryHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the events for the specified EC2 Fleet during the specified time.</p> <p>EC2 Fleet events are delayed by up to 30 seconds before they can be described. This ensures that you can query by the last evaluated time and not miss a recorded event. EC2 Fleet events are available for 48 hours.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/fleet-monitor.html">Monitor fleet events using Amazon EventBridge</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'GET_DescribeFleetHistory',
    },
  })
  .post('/#Action=DescribeFleetHistory', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribefleethistoryModel.POST_DescribeFleetHistoryQuery,
    headers: ActionDescribefleethistoryModel.POST_DescribeFleetHistoryHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the events for the specified EC2 Fleet during the specified time.</p> <p>EC2 Fleet events are delayed by up to 30 seconds before they can be described. This ensures that you can query by the last evaluated time and not miss a recorded event. EC2 Fleet events are available for 48 hours.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/fleet-monitor.html">Monitor fleet events using Amazon EventBridge</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'POST_DescribeFleetHistory',
    },
  })
