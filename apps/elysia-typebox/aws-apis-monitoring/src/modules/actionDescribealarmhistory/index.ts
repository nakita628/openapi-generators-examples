import { Elysia, t } from 'elysia'
import { ActionDescribealarmhistoryModel } from './model'

export const actionDescribealarmhistory = new Elysia()
  .get('/#Action=DescribeAlarmHistory', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribealarmhistoryModel.GET_DescribeAlarmHistoryQuery,
    headers: ActionDescribealarmhistoryModel.GET_DescribeAlarmHistoryHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Retrieves the history for the specified alarm. You can filter the results by date range or item type. If an alarm name is not specified, the histories for either all metric alarms or all composite alarms are returned.</p> <p>CloudWatch retains the history of an alarm even if you delete the alarm.</p> <p>To use this operation and return information about a composite alarm, you must be signed on with the <code>cloudwatch:DescribeAlarmHistory</code> permission that is scoped to <code>*</code>. You can't return information about composite alarms if your <code>cloudwatch:DescribeAlarmHistory</code> permission has a narrower scope.</p>",
      operationId: 'GET_DescribeAlarmHistory',
    },
  })
  .post('/#Action=DescribeAlarmHistory', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribealarmhistoryModel.POST_DescribeAlarmHistoryQuery,
    headers: ActionDescribealarmhistoryModel.POST_DescribeAlarmHistoryHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Retrieves the history for the specified alarm. You can filter the results by date range or item type. If an alarm name is not specified, the histories for either all metric alarms or all composite alarms are returned.</p> <p>CloudWatch retains the history of an alarm even if you delete the alarm.</p> <p>To use this operation and return information about a composite alarm, you must be signed on with the <code>cloudwatch:DescribeAlarmHistory</code> permission that is scoped to <code>*</code>. You can't return information about composite alarms if your <code>cloudwatch:DescribeAlarmHistory</code> permission has a narrower scope.</p>",
      operationId: 'POST_DescribeAlarmHistory',
    },
  })
