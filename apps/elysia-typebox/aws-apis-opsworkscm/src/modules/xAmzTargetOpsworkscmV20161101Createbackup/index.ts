import { Elysia } from 'elysia'
import {
  BackupSchema,
  BackupIdSchema,
  BackupStatusSchema,
  BackupTypeSchema,
  CreateBackupRequestSchema,
  CreateBackupResponseSchema,
  IntegerSchema,
  InvalidStateExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServerNameSchema,
  StringSchema,
  StringsSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  TimeWindowDefinitionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworkscmV20161101CreatebackupModel } from './model'

export const xAmzTargetOpsworkscmV20161101Createbackup = new Elysia()
  .model({
    Backup: BackupSchema,
    BackupId: BackupIdSchema,
    BackupStatus: BackupStatusSchema,
    BackupType: BackupTypeSchema,
    CreateBackupRequest: CreateBackupRequestSchema,
    CreateBackupResponse: CreateBackupResponseSchema,
    Integer: IntegerSchema,
    InvalidStateException: InvalidStateExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServerName: ServerNameSchema,
    String: StringSchema,
    Strings: StringsSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    TimeWindowDefinition: TimeWindowDefinitionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateBackup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworkscmV20161101CreatebackupModel.CreateBackupHeaders,
    body: 'CreateBackupRequest',
    response: {
      200: 'CreateBackupResponse',
      480: 'InvalidStateException',
      481: 'LimitExceededException',
      482: 'ResourceNotFoundException',
      483: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        '<p> Creates an application-level backup of a server. While the server is in the <code>BACKING_UP</code> state, the server cannot be changed, and no additional backup can be created. </p> <p> Backups can be created for servers in <code>RUNNING</code>, <code>HEALTHY</code>, and <code>UNHEALTHY</code> states. By default, you can create a maximum of 50 manual backups. </p> <p> This operation is asynchronous. </p> <p> A <code>LimitExceededException</code> is thrown when the maximum number of manual backups is reached. An <code>InvalidStateException</code> is thrown when the server is not in any of the following states: RUNNING, HEALTHY, or UNHEALTHY. A <code>ResourceNotFoundException</code> is thrown when the server is not found. A <code>ValidationException</code> is thrown when parameters of the request are not valid. </p>',
      operationId: 'CreateBackup',
    },
  })
