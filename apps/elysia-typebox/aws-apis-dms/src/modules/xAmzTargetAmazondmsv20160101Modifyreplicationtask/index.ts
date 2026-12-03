import { Elysia } from 'elysia'
import {
  IntegerSchema,
  InvalidResourceStateFaultSchema,
  KMSKeyNotAccessibleFaultSchema,
  LongSchema,
  MigrationTypeValueSchema,
  ModifyReplicationTaskMessageSchema,
  ModifyReplicationTaskResponseSchema,
  ReplicationTaskSchema,
  ReplicationTaskStatsSchema,
  ResourceAlreadyExistsFaultSchema,
  ResourceNotFoundFaultSchema,
  StringSchema,
  TStampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101ModifyreplicationtaskModel } from './model'

export const xAmzTargetAmazondmsv20160101Modifyreplicationtask = new Elysia()
  .model({
    Integer: IntegerSchema,
    InvalidResourceStateFault: InvalidResourceStateFaultSchema,
    KMSKeyNotAccessibleFault: KMSKeyNotAccessibleFaultSchema,
    Long: LongSchema,
    MigrationTypeValue: MigrationTypeValueSchema,
    ModifyReplicationTaskMessage: ModifyReplicationTaskMessageSchema,
    ModifyReplicationTaskResponse: ModifyReplicationTaskResponseSchema,
    ReplicationTask: ReplicationTaskSchema,
    ReplicationTaskStats: ReplicationTaskStatsSchema,
    ResourceAlreadyExistsFault: ResourceAlreadyExistsFaultSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    String: StringSchema,
    TStamp: TStampSchema,
  })
  .post('/#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationTask', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazondmsv20160101ModifyreplicationtaskModel.ModifyReplicationTaskHeaders,
    body: 'ModifyReplicationTaskMessage',
    response: {
      200: 'ModifyReplicationTaskResponse',
      480: 'InvalidResourceStateFault',
      481: 'ResourceNotFoundFault',
      482: 'ResourceAlreadyExistsFault',
      483: 'KMSKeyNotAccessibleFault',
    },
    detail: {
      tags: [],
      description:
        '<p>Modifies the specified replication task.</p> <p>You can\'t modify the task endpoints. The task must be stopped before you can modify it. </p> <p>For more information about DMS tasks, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.html">Working with Migration Tasks</a> in the <i>Database Migration Service User Guide</i>.</p>',
      operationId: 'ModifyReplicationTask',
    },
  })
