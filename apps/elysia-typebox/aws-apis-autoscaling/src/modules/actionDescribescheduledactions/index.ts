import { Elysia, t } from 'elysia'
import { ActionDescribescheduledactionsModel } from './model'

export const actionDescribescheduledactions = new Elysia()
  .get('/#Action=DescribeScheduledActions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribescheduledactionsModel.GET_DescribeScheduledActionsQuery,
    headers: ActionDescribescheduledactionsModel.GET_DescribeScheduledActionsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Gets information about the scheduled actions that haven't run or that have not reached their end time.</p> <p>To describe the scaling activities for scheduled actions that have already run, call the <a>DescribeScalingActivities</a> API.</p>",
      operationId: 'GET_DescribeScheduledActions',
    },
  })
  .post('/#Action=DescribeScheduledActions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribescheduledactionsModel.POST_DescribeScheduledActionsQuery,
    headers: ActionDescribescheduledactionsModel.POST_DescribeScheduledActionsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Gets information about the scheduled actions that haven't run or that have not reached their end time.</p> <p>To describe the scaling activities for scheduled actions that have already run, call the <a>DescribeScalingActivities</a> API.</p>",
      operationId: 'POST_DescribeScheduledActions',
    },
  })
