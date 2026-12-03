import { Elysia } from 'elysia'
import {
  BackupIdSchema,
  CloudHsmAccessDeniedExceptionSchema,
  CloudHsmInternalFailureExceptionSchema,
  CloudHsmInvalidRequestExceptionSchema,
  CloudHsmResourceNotFoundExceptionSchema,
  CloudHsmServiceExceptionSchema,
  CloudHsmTagExceptionSchema,
  ClusterIdSchema,
  CopyBackupToRegionRequestSchema,
  CopyBackupToRegionResponseSchema,
  DestinationBackupSchema,
  RegionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetBaldrapiserviceCopybackuptoregionModel } from './model'

export const xAmzTargetBaldrapiserviceCopybackuptoregion = new Elysia()
  .model({
    BackupId: BackupIdSchema,
    CloudHsmAccessDeniedException: CloudHsmAccessDeniedExceptionSchema,
    CloudHsmInternalFailureException: CloudHsmInternalFailureExceptionSchema,
    CloudHsmInvalidRequestException: CloudHsmInvalidRequestExceptionSchema,
    CloudHsmResourceNotFoundException: CloudHsmResourceNotFoundExceptionSchema,
    CloudHsmServiceException: CloudHsmServiceExceptionSchema,
    CloudHsmTagException: CloudHsmTagExceptionSchema,
    ClusterId: ClusterIdSchema,
    CopyBackupToRegionRequest: CopyBackupToRegionRequestSchema,
    CopyBackupToRegionResponse: CopyBackupToRegionResponseSchema,
    DestinationBackup: DestinationBackupSchema,
    Region: RegionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=BaldrApiService.CopyBackupToRegion', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetBaldrapiserviceCopybackuptoregionModel.CopyBackupToRegionHeaders,
    body: 'CopyBackupToRegionRequest',
    response: {
      200: 'CopyBackupToRegionResponse',
      480: 'CloudHsmAccessDeniedException',
      481: 'CloudHsmInternalFailureException',
      482: 'CloudHsmInvalidRequestException',
      483: 'CloudHsmResourceNotFoundException',
      484: 'CloudHsmServiceException',
      485: 'CloudHsmTagException',
    },
    detail: {
      tags: [],
      description: 'Copy an AWS CloudHSM cluster backup to a different region.',
      operationId: 'CopyBackupToRegion',
    },
  })
