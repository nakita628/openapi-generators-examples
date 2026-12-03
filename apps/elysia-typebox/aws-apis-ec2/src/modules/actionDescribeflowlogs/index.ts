import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribeflowlogsModel } from './model'

export const actionDescribeflowlogs = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeFlowLogs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeflowlogsModel.GET_DescribeFlowLogsQuery,
    headers: ActionDescribeflowlogsModel.GET_DescribeFlowLogsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes one or more flow logs.</p> <p>To view the published flow log records, you must view the log destination. For example, the CloudWatch Logs log group, the Amazon S3 bucket, or the Kinesis Data Firehose delivery stream.</p>',
      operationId: 'GET_DescribeFlowLogs',
    },
  })
  .post('/#Action=DescribeFlowLogs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeflowlogsModel.POST_DescribeFlowLogsQuery,
    headers: ActionDescribeflowlogsModel.POST_DescribeFlowLogsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes one or more flow logs.</p> <p>To view the published flow log records, you must view the log destination. For example, the CloudWatch Logs log group, the Amazon S3 bucket, or the Kinesis Data Firehose delivery stream.</p>',
      operationId: 'POST_DescribeFlowLogs',
    },
  })
