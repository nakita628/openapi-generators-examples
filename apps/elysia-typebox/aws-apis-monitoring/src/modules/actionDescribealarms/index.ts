import { Elysia, t } from 'elysia'
import { ActionDescribealarmsModel } from './model'

export const actionDescribealarms = new Elysia()
  .get('/#Action=DescribeAlarms', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribealarmsModel.GET_DescribeAlarmsQuery,
    headers: ActionDescribealarmsModel.GET_DescribeAlarmsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Retrieves the specified alarms. You can filter the results by specifying a prefix for the alarm name, the alarm state, or a prefix for any action.</p> <p>To use this operation and return information about composite alarms, you must be signed on with the <code>cloudwatch:DescribeAlarms</code> permission that is scoped to <code>*</code>. You can't return information about composite alarms if your <code>cloudwatch:DescribeAlarms</code> permission has a narrower scope.</p>",
      operationId: 'GET_DescribeAlarms',
    },
  })
  .post('/#Action=DescribeAlarms', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribealarmsModel.POST_DescribeAlarmsQuery,
    headers: ActionDescribealarmsModel.POST_DescribeAlarmsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Retrieves the specified alarms. You can filter the results by specifying a prefix for the alarm name, the alarm state, or a prefix for any action.</p> <p>To use this operation and return information about composite alarms, you must be signed on with the <code>cloudwatch:DescribeAlarms</code> permission that is scoped to <code>*</code>. You can't return information about composite alarms if your <code>cloudwatch:DescribeAlarms</code> permission has a narrower scope.</p>",
      operationId: 'POST_DescribeAlarms',
    },
  })
