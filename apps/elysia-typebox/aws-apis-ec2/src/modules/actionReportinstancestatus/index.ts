import { Elysia, t } from 'elysia'
import { ActionReportinstancestatusModel } from './model'

export const actionReportinstancestatus = new Elysia()
  .get('/#Action=ReportInstanceStatus', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionReportinstancestatusModel.GET_ReportInstanceStatusQuery,
    headers: ActionReportinstancestatusModel.GET_ReportInstanceStatusHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Submits feedback about the status of an instance. The instance must be in the <code>running</code> state. If your experience with the instance differs from the instance status returned by <a>DescribeInstanceStatus</a>, use <a>ReportInstanceStatus</a> to report your experience with the instance. Amazon EC2 collects this information to improve the accuracy of status checks.</p> <p>Use of this action does not change the value returned by <a>DescribeInstanceStatus</a>.</p>',
      operationId: 'GET_ReportInstanceStatus',
    },
  })
  .post('/#Action=ReportInstanceStatus', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionReportinstancestatusModel.POST_ReportInstanceStatusQuery,
    headers: ActionReportinstancestatusModel.POST_ReportInstanceStatusHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Submits feedback about the status of an instance. The instance must be in the <code>running</code> state. If your experience with the instance differs from the instance status returned by <a>DescribeInstanceStatus</a>, use <a>ReportInstanceStatus</a> to report your experience with the instance. Amazon EC2 collects this information to improve the accuracy of status checks.</p> <p>Use of this action does not change the value returned by <a>DescribeInstanceStatus</a>.</p>',
      operationId: 'POST_ReportInstanceStatus',
    },
  })
