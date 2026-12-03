import { Elysia } from 'elysia'
import {
  BackupBeingCopiedSchema,
  BackupIdSchema,
  BackupInProgressSchema,
  BackupLifecycleSchema,
  BackupNotFoundSchema,
  BackupRestoringSchema,
  BadRequestSchema,
  ClientRequestTokenSchema,
  DeleteBackupRequestSchema,
  DeleteBackupResponseSchema,
  IncompatibleParameterErrorSchema,
  InternalServerErrorSchema,
} from '../../components/schemas'
import { XAmzTargetAwssimbaapiserviceV20180301DeletebackupModel } from './model'

export const xAmzTargetAwssimbaapiserviceV20180301Deletebackup = new Elysia()
  .model({
    BackupBeingCopied: BackupBeingCopiedSchema,
    BackupId: BackupIdSchema,
    BackupInProgress: BackupInProgressSchema,
    BackupLifecycle: BackupLifecycleSchema,
    BackupNotFound: BackupNotFoundSchema,
    BackupRestoring: BackupRestoringSchema,
    BadRequest: BadRequestSchema,
    ClientRequestToken: ClientRequestTokenSchema,
    DeleteBackupRequest: DeleteBackupRequestSchema,
    DeleteBackupResponse: DeleteBackupResponseSchema,
    IncompatibleParameterError: IncompatibleParameterErrorSchema,
    InternalServerError: InternalServerErrorSchema,
  })
  .post('/#X-Amz-Target=AWSSimbaAPIService_v20180301.DeleteBackup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwssimbaapiserviceV20180301DeletebackupModel.DeleteBackupHeaders,
    body: 'DeleteBackupRequest',
    response: {
      200: 'DeleteBackupResponse',
      480: 'BadRequest',
      481: 'BackupInProgress',
      482: 'BackupNotFound',
      483: 'BackupRestoring',
      484: 'IncompatibleParameterError',
      485: 'InternalServerError',
      486: 'BackupBeingCopied',
    },
    detail: {
      tags: [],
      description:
        "<p>Deletes an Amazon FSx backup. After deletion, the backup no longer exists, and its data is gone.</p> <p>The <code>DeleteBackup</code> call returns instantly. The backup won't show up in later <code>DescribeBackups</code> calls.</p> <important> <p>The data in a deleted backup is also deleted and can't be recovered by any means.</p> </important>",
      operationId: 'DeleteBackup',
    },
  })
