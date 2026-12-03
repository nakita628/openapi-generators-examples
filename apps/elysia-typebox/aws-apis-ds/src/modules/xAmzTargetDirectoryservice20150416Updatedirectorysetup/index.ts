import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ClientExceptionSchema,
  CreateSnapshotBeforeUpdateSchema,
  DirectoryDoesNotExistExceptionSchema,
  DirectoryIdSchema,
  DirectoryInDesiredStateExceptionSchema,
  DirectoryUnavailableExceptionSchema,
  InvalidParameterExceptionSchema,
  OSUpdateSettingsSchema,
  OSVersionSchema,
  ServiceExceptionSchema,
  SnapshotLimitExceededExceptionSchema,
  UnsupportedOperationExceptionSchema,
  UpdateDirectorySetupRequestSchema,
  UpdateDirectorySetupResultSchema,
  UpdateTypeSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416UpdatedirectorysetupModel } from './model'

export const xAmzTargetDirectoryservice20150416Updatedirectorysetup = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ClientException: ClientExceptionSchema,
    CreateSnapshotBeforeUpdate: CreateSnapshotBeforeUpdateSchema,
    DirectoryDoesNotExistException: DirectoryDoesNotExistExceptionSchema,
    DirectoryId: DirectoryIdSchema,
    DirectoryInDesiredStateException: DirectoryInDesiredStateExceptionSchema,
    DirectoryUnavailableException: DirectoryUnavailableExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OSUpdateSettings: OSUpdateSettingsSchema,
    OSVersion: OSVersionSchema,
    ServiceException: ServiceExceptionSchema,
    SnapshotLimitExceededException: SnapshotLimitExceededExceptionSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
    UpdateDirectorySetupRequest: UpdateDirectorySetupRequestSchema,
    UpdateDirectorySetupResult: UpdateDirectorySetupResultSchema,
    UpdateType: UpdateTypeSchema,
  })
  .post(
    '/#X-Amz-Target=DirectoryService_20150416.UpdateDirectorySetup',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetDirectoryservice20150416UpdatedirectorysetupModel.UpdateDirectorySetupHeaders,
      body: 'UpdateDirectorySetupRequest',
      response: {
        200: 'UpdateDirectorySetupResult',
        480: 'UnsupportedOperationException',
        481: 'DirectoryInDesiredStateException',
        482: 'DirectoryUnavailableException',
        483: 'SnapshotLimitExceededException',
        484: 'InvalidParameterException',
        485: 'DirectoryDoesNotExistException',
        486: 'AccessDeniedException',
        487: 'ClientException',
        488: 'ServiceException',
      },
      detail: {
        tags: [],
        description: ' Updates the directory for a particular update type. ',
        operationId: 'UpdateDirectorySetup',
      },
    },
  )
