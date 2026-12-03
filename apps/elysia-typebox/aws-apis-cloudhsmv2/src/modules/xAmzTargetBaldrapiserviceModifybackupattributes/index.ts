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
  ModifyBackupAttributesRequestSchema,
  ModifyBackupAttributesResponseSchema,
  RegionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetBaldrapiserviceModifybackupattributesModel } from './model'

export const xAmzTargetBaldrapiserviceModifybackupattributes = new Elysia()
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
    ModifyBackupAttributesRequest: ModifyBackupAttributesRequestSchema,
    ModifyBackupAttributesResponse: ModifyBackupAttributesResponseSchema,
    Region: RegionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=BaldrApiService.ModifyBackupAttributes', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetBaldrapiserviceModifybackupattributesModel.ModifyBackupAttributesHeaders,
    body: 'ModifyBackupAttributesRequest',
    response: {
      200: 'ModifyBackupAttributesResponse',
      480: 'CloudHsmAccessDeniedException',
      481: 'CloudHsmInternalFailureException',
      482: 'CloudHsmInvalidRequestException',
      483: 'CloudHsmResourceNotFoundException',
      484: 'CloudHsmServiceException',
    },
    detail: {
      tags: [],
      description: 'Modifies attributes for AWS CloudHSM backup.',
      operationId: 'ModifyBackupAttributes',
    },
  })
