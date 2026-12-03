import { Elysia } from 'elysia'
import {
  BackupIdSchema,
  DeleteBackupRequestSchema,
  DeleteBackupResponseSchema,
  InvalidStateExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworkscmV20161101DeletebackupModel } from './model'

export const xAmzTargetOpsworkscmV20161101Deletebackup = new Elysia()
  .model({
    BackupId: BackupIdSchema,
    DeleteBackupRequest: DeleteBackupRequestSchema,
    DeleteBackupResponse: DeleteBackupResponseSchema,
    InvalidStateException: InvalidStateExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteBackup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworkscmV20161101DeletebackupModel.DeleteBackupHeaders,
    body: 'DeleteBackupRequest',
    response: {
      200: 'DeleteBackupResponse',
      480: 'InvalidStateException',
      481: 'ResourceNotFoundException',
      482: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        '<p> Deletes a backup. You can delete both manual and automated backups. This operation is asynchronous. </p> <p> An <code>InvalidStateException</code> is thrown when a backup deletion is already in progress. A <code>ResourceNotFoundException</code> is thrown when the backup does not exist. A <code>ValidationException</code> is thrown when parameters of the request are not valid. </p>',
      operationId: 'DeleteBackup',
    },
  })
