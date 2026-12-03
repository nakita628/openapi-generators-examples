import { Elysia } from 'elysia'
import {
  DescribeReplicationInstanceTaskLogsMessageSchema,
  DescribeReplicationInstanceTaskLogsResponseSchema,
  IntegerOptionalSchema,
  InvalidResourceStateFaultSchema,
  LongSchema,
  ReplicationInstanceTaskLogSchema,
  ReplicationInstanceTaskLogsListSchema,
  ResourceNotFoundFaultSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101DescribereplicationinstancetasklogsModel } from './model'

export const xAmzTargetAmazondmsv20160101Describereplicationinstancetasklogs = new Elysia()
  .model({
    DescribeReplicationInstanceTaskLogsMessage: DescribeReplicationInstanceTaskLogsMessageSchema,
    DescribeReplicationInstanceTaskLogsResponse: DescribeReplicationInstanceTaskLogsResponseSchema,
    IntegerOptional: IntegerOptionalSchema,
    InvalidResourceStateFault: InvalidResourceStateFaultSchema,
    Long: LongSchema,
    ReplicationInstanceTaskLog: ReplicationInstanceTaskLogSchema,
    ReplicationInstanceTaskLogsList: ReplicationInstanceTaskLogsListSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAmazondmsv20160101DescribereplicationinstancetasklogsModel.DescribeReplicationInstanceTaskLogsQuery,
      headers:
        XAmzTargetAmazondmsv20160101DescribereplicationinstancetasklogsModel.DescribeReplicationInstanceTaskLogsHeaders,
      body: 'DescribeReplicationInstanceTaskLogsMessage',
      response: {
        200: 'DescribeReplicationInstanceTaskLogsResponse',
        480: 'ResourceNotFoundFault',
        481: 'InvalidResourceStateFault',
      },
      detail: {
        tags: [],
        description: 'Returns information about the task logs for the specified task.',
        operationId: 'DescribeReplicationInstanceTaskLogs',
      },
    },
  )
