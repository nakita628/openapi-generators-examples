import { Elysia } from 'elysia'
import {
  BackupSchema,
  BackupIdSchema,
  BackupStateSchema,
  BooleanSchema,
  CloudHsmAccessDeniedExceptionSchema,
  CloudHsmInternalFailureExceptionSchema,
  CloudHsmInvalidRequestExceptionSchema,
  CloudHsmResourceNotFoundExceptionSchema,
  CloudHsmServiceExceptionSchema,
  ClusterIdSchema,
  RegionSchema,
  RestoreBackupRequestSchema,
  RestoreBackupResponseSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetBaldrapiserviceRestorebackupModel } from './model'

export const xAmzTargetBaldrapiserviceRestorebackup = new Elysia()
  .model({
    Backup: BackupSchema,
    BackupId: BackupIdSchema,
    BackupState: BackupStateSchema,
    Boolean: BooleanSchema,
    CloudHsmAccessDeniedException: CloudHsmAccessDeniedExceptionSchema,
    CloudHsmInternalFailureException: CloudHsmInternalFailureExceptionSchema,
    CloudHsmInvalidRequestException: CloudHsmInvalidRequestExceptionSchema,
    CloudHsmResourceNotFoundException: CloudHsmResourceNotFoundExceptionSchema,
    CloudHsmServiceException: CloudHsmServiceExceptionSchema,
    ClusterId: ClusterIdSchema,
    Region: RegionSchema,
    RestoreBackupRequest: RestoreBackupRequestSchema,
    RestoreBackupResponse: RestoreBackupResponseSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=BaldrApiService.RestoreBackup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetBaldrapiserviceRestorebackupModel.RestoreBackupHeaders,
    body: 'RestoreBackupRequest',
    response: {
      200: 'RestoreBackupResponse',
      480: 'CloudHsmAccessDeniedException',
      481: 'CloudHsmInternalFailureException',
      482: 'CloudHsmInvalidRequestException',
      483: 'CloudHsmResourceNotFoundException',
      484: 'CloudHsmServiceException',
    },
    detail: {
      tags: [],
      description:
        'Restores a specified AWS CloudHSM backup that is in the <code>PENDING_DELETION</code> state. For mor information on deleting a backup, see <a>DeleteBackup</a>.',
      operationId: 'RestoreBackup',
    },
  })
