import { Elysia } from 'elysia'
import {
  DeleteReplicationTaskMessageSchema,
  DeleteReplicationTaskResponseSchema,
  IntegerSchema,
  InvalidResourceStateFaultSchema,
  LongSchema,
  MigrationTypeValueSchema,
  ReplicationTaskSchema,
  ReplicationTaskStatsSchema,
  ResourceNotFoundFaultSchema,
  StringSchema,
  TStampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101DeletereplicationtaskModel } from './model'

export const xAmzTargetAmazondmsv20160101Deletereplicationtask = new Elysia()
  .model({
    DeleteReplicationTaskMessage: DeleteReplicationTaskMessageSchema,
    DeleteReplicationTaskResponse: DeleteReplicationTaskResponseSchema,
    Integer: IntegerSchema,
    InvalidResourceStateFault: InvalidResourceStateFaultSchema,
    Long: LongSchema,
    MigrationTypeValue: MigrationTypeValueSchema,
    ReplicationTask: ReplicationTaskSchema,
    ReplicationTaskStats: ReplicationTaskStatsSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    String: StringSchema,
    TStamp: TStampSchema,
  })
  .post('/#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTask', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazondmsv20160101DeletereplicationtaskModel.DeleteReplicationTaskHeaders,
    body: 'DeleteReplicationTaskMessage',
    response: {
      200: 'DeleteReplicationTaskResponse',
      480: 'ResourceNotFoundFault',
      481: 'InvalidResourceStateFault',
    },
    detail: {
      tags: [],
      description: 'Deletes the specified replication task.',
      operationId: 'DeleteReplicationTask',
    },
  })
