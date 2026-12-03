import { Elysia } from 'elysia'
import {
  IntegerSchema,
  InvalidResourceStateFaultSchema,
  LongSchema,
  MigrationTypeValueSchema,
  ReplicationTaskSchema,
  ReplicationTaskStatsSchema,
  ResourceNotFoundFaultSchema,
  StopReplicationTaskMessageSchema,
  StopReplicationTaskResponseSchema,
  StringSchema,
  TStampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101StopreplicationtaskModel } from './model'

export const xAmzTargetAmazondmsv20160101Stopreplicationtask = new Elysia()
  .model({
    Integer: IntegerSchema,
    InvalidResourceStateFault: InvalidResourceStateFaultSchema,
    Long: LongSchema,
    MigrationTypeValue: MigrationTypeValueSchema,
    ReplicationTask: ReplicationTaskSchema,
    ReplicationTaskStats: ReplicationTaskStatsSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    StopReplicationTaskMessage: StopReplicationTaskMessageSchema,
    StopReplicationTaskResponse: StopReplicationTaskResponseSchema,
    String: StringSchema,
    TStamp: TStampSchema,
  })
  .post('/#X-Amz-Target=AmazonDMSv20160101.StopReplicationTask', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazondmsv20160101StopreplicationtaskModel.StopReplicationTaskHeaders,
    body: 'StopReplicationTaskMessage',
    response: {
      200: 'StopReplicationTaskResponse',
      480: 'ResourceNotFoundFault',
      481: 'InvalidResourceStateFault',
    },
    detail: {
      tags: [],
      description: 'Stops the replication task.',
      operationId: 'StopReplicationTask',
    },
  })
