import { Elysia } from 'elysia'
import {
  BooleanOptionalSchema,
  DescribeReplicationTasksMessageSchema,
  DescribeReplicationTasksResponseSchema,
  FilterSchema,
  FilterListSchema,
  FilterValueListSchema,
  IntegerSchema,
  IntegerOptionalSchema,
  LongSchema,
  MigrationTypeValueSchema,
  ReplicationTaskSchema,
  ReplicationTaskListSchema,
  ReplicationTaskStatsSchema,
  ResourceNotFoundFaultSchema,
  StringSchema,
  TStampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101DescribereplicationtasksModel } from './model'

export const xAmzTargetAmazondmsv20160101Describereplicationtasks = new Elysia()
  .model({
    BooleanOptional: BooleanOptionalSchema,
    DescribeReplicationTasksMessage: DescribeReplicationTasksMessageSchema,
    DescribeReplicationTasksResponse: DescribeReplicationTasksResponseSchema,
    Filter: FilterSchema,
    FilterList: FilterListSchema,
    FilterValueList: FilterValueListSchema,
    Integer: IntegerSchema,
    IntegerOptional: IntegerOptionalSchema,
    Long: LongSchema,
    MigrationTypeValue: MigrationTypeValueSchema,
    ReplicationTask: ReplicationTaskSchema,
    ReplicationTaskList: ReplicationTaskListSchema,
    ReplicationTaskStats: ReplicationTaskStatsSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    String: StringSchema,
    TStamp: TStampSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTasks',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAmazondmsv20160101DescribereplicationtasksModel.DescribeReplicationTasksQuery,
      headers:
        XAmzTargetAmazondmsv20160101DescribereplicationtasksModel.DescribeReplicationTasksHeaders,
      body: 'DescribeReplicationTasksMessage',
      response: { 200: 'DescribeReplicationTasksResponse', 480: 'ResourceNotFoundFault' },
      detail: {
        tags: [],
        description:
          'Returns information about replication tasks for your account in the current region.',
        operationId: 'DescribeReplicationTasks',
      },
    },
  )
