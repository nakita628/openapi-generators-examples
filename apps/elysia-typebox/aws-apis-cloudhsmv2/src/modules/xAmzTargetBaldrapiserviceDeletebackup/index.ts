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
  DeleteBackupRequestSchema,
  DeleteBackupResponseSchema,
  RegionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetBaldrapiserviceDeletebackupModel } from './model'

export const xAmzTargetBaldrapiserviceDeletebackup = new Elysia()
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
    DeleteBackupRequest: DeleteBackupRequestSchema,
    DeleteBackupResponse: DeleteBackupResponseSchema,
    Region: RegionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=BaldrApiService.DeleteBackup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetBaldrapiserviceDeletebackupModel.DeleteBackupHeaders,
    body: 'DeleteBackupRequest',
    response: {
      200: 'DeleteBackupResponse',
      480: 'CloudHsmAccessDeniedException',
      481: 'CloudHsmInternalFailureException',
      482: 'CloudHsmInvalidRequestException',
      483: 'CloudHsmResourceNotFoundException',
      484: 'CloudHsmServiceException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a specified AWS CloudHSM backup. A backup can be restored up to 7 days after the DeleteBackup request is made. For more information on restoring a backup, see <a>RestoreBackup</a>.',
      operationId: 'DeleteBackup',
    },
  })
