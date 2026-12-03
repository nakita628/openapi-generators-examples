import { Elysia } from 'elysia'
import {
  AccessDeniedFaultSchema,
  CreateReplicationTaskMessageSchema,
  CreateReplicationTaskResponseSchema,
  IntegerSchema,
  InvalidResourceStateFaultSchema,
  KMSKeyNotAccessibleFaultSchema,
  LongSchema,
  MigrationTypeValueSchema,
  ReplicationTaskSchema,
  ReplicationTaskStatsSchema,
  ResourceAlreadyExistsFaultSchema,
  ResourceNotFoundFaultSchema,
  ResourceQuotaExceededFaultSchema,
  StringSchema,
  TStampSchema,
  TagSchema,
  TagListSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101CreatereplicationtaskModel } from './model'

export const xAmzTargetAmazondmsv20160101Createreplicationtask = new Elysia()
  .model({
    AccessDeniedFault: AccessDeniedFaultSchema,
    CreateReplicationTaskMessage: CreateReplicationTaskMessageSchema,
    CreateReplicationTaskResponse: CreateReplicationTaskResponseSchema,
    Integer: IntegerSchema,
    InvalidResourceStateFault: InvalidResourceStateFaultSchema,
    KMSKeyNotAccessibleFault: KMSKeyNotAccessibleFaultSchema,
    Long: LongSchema,
    MigrationTypeValue: MigrationTypeValueSchema,
    ReplicationTask: ReplicationTaskSchema,
    ReplicationTaskStats: ReplicationTaskStatsSchema,
    ResourceAlreadyExistsFault: ResourceAlreadyExistsFaultSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    ResourceQuotaExceededFault: ResourceQuotaExceededFaultSchema,
    String: StringSchema,
    TStamp: TStampSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
  })
  .post('/#X-Amz-Target=AmazonDMSv20160101.CreateReplicationTask', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazondmsv20160101CreatereplicationtaskModel.CreateReplicationTaskHeaders,
    body: 'CreateReplicationTaskMessage',
    response: {
      200: 'CreateReplicationTaskResponse',
      480: 'AccessDeniedFault',
      481: 'InvalidResourceStateFault',
      482: 'ResourceAlreadyExistsFault',
      483: 'ResourceNotFoundFault',
      484: 'KMSKeyNotAccessibleFault',
      485: 'ResourceQuotaExceededFault',
    },
    detail: {
      tags: [],
      description: 'Creates a replication task using the specified parameters.',
      operationId: 'CreateReplicationTask',
    },
  })
