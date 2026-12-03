import { Elysia } from 'elysia'
import {
  AccessDeniedFaultSchema,
  IntegerSchema,
  InvalidResourceStateFaultSchema,
  KMSKeyNotAccessibleFaultSchema,
  LongSchema,
  MigrationTypeValueSchema,
  MoveReplicationTaskMessageSchema,
  MoveReplicationTaskResponseSchema,
  ReplicationTaskSchema,
  ReplicationTaskStatsSchema,
  ResourceNotFoundFaultSchema,
  ResourceQuotaExceededFaultSchema,
  StringSchema,
  TStampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101MovereplicationtaskModel } from './model'

export const xAmzTargetAmazondmsv20160101Movereplicationtask = new Elysia()
  .model({
    AccessDeniedFault: AccessDeniedFaultSchema,
    Integer: IntegerSchema,
    InvalidResourceStateFault: InvalidResourceStateFaultSchema,
    KMSKeyNotAccessibleFault: KMSKeyNotAccessibleFaultSchema,
    Long: LongSchema,
    MigrationTypeValue: MigrationTypeValueSchema,
    MoveReplicationTaskMessage: MoveReplicationTaskMessageSchema,
    MoveReplicationTaskResponse: MoveReplicationTaskResponseSchema,
    ReplicationTask: ReplicationTaskSchema,
    ReplicationTaskStats: ReplicationTaskStatsSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    ResourceQuotaExceededFault: ResourceQuotaExceededFaultSchema,
    String: StringSchema,
    TStamp: TStampSchema,
  })
  .post('/#X-Amz-Target=AmazonDMSv20160101.MoveReplicationTask', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazondmsv20160101MovereplicationtaskModel.MoveReplicationTaskHeaders,
    body: 'MoveReplicationTaskMessage',
    response: {
      200: 'MoveReplicationTaskResponse',
      480: 'AccessDeniedFault',
      481: 'InvalidResourceStateFault',
      482: 'ResourceNotFoundFault',
      483: 'KMSKeyNotAccessibleFault',
      484: 'ResourceQuotaExceededFault',
    },
    detail: {
      tags: [],
      description:
        'Moves a replication task from its current replication instance to a different target replication instance using the specified parameters. The target replication instance must be created with the same or later DMS version as the current replication instance.',
      operationId: 'MoveReplicationTask',
    },
  })
