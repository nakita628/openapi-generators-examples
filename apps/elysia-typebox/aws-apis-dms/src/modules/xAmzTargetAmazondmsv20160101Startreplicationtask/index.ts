import { Elysia } from 'elysia'
import {
  AccessDeniedFaultSchema,
  IntegerSchema,
  InvalidResourceStateFaultSchema,
  LongSchema,
  MigrationTypeValueSchema,
  ReplicationTaskSchema,
  ReplicationTaskStatsSchema,
  ResourceNotFoundFaultSchema,
  StartReplicationTaskMessageSchema,
  StartReplicationTaskResponseSchema,
  StartReplicationTaskTypeValueSchema,
  StringSchema,
  TStampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101StartreplicationtaskModel } from './model'

export const xAmzTargetAmazondmsv20160101Startreplicationtask = new Elysia()
  .model({
    AccessDeniedFault: AccessDeniedFaultSchema,
    Integer: IntegerSchema,
    InvalidResourceStateFault: InvalidResourceStateFaultSchema,
    Long: LongSchema,
    MigrationTypeValue: MigrationTypeValueSchema,
    ReplicationTask: ReplicationTaskSchema,
    ReplicationTaskStats: ReplicationTaskStatsSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    StartReplicationTaskMessage: StartReplicationTaskMessageSchema,
    StartReplicationTaskResponse: StartReplicationTaskResponseSchema,
    StartReplicationTaskTypeValue: StartReplicationTaskTypeValueSchema,
    String: StringSchema,
    TStamp: TStampSchema,
  })
  .post('/#X-Amz-Target=AmazonDMSv20160101.StartReplicationTask', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazondmsv20160101StartreplicationtaskModel.StartReplicationTaskHeaders,
    body: 'StartReplicationTaskMessage',
    response: {
      200: 'StartReplicationTaskResponse',
      480: 'ResourceNotFoundFault',
      481: 'InvalidResourceStateFault',
      482: 'AccessDeniedFault',
    },
    detail: {
      tags: [],
      description:
        '<p>Starts the replication task.</p> <p>For more information about DMS tasks, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.html">Working with Migration Tasks </a> in the <i>Database Migration Service User Guide.</i> </p>',
      operationId: 'StartReplicationTask',
    },
  })
