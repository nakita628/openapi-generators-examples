import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DataSourceIdSchema,
  IndexIdSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StopDataSourceSyncJobRequestSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceStopdatasourcesyncjobModel } from './model'

export const xAmzTargetAwskendrafrontendserviceStopdatasourcesyncjob = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DataSourceId: DataSourceIdSchema,
    IndexId: IndexIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StopDataSourceSyncJobRequest: StopDataSourceSyncJobRequestSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSKendraFrontendService.StopDataSourceSyncJob',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwskendrafrontendserviceStopdatasourcesyncjobModel.StopDataSourceSyncJobHeaders,
      body: 'StopDataSourceSyncJobRequest',
      response: {
        200: t.Void(),
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'ThrottlingException',
        483: 'AccessDeniedException',
        484: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          "Stops a synchronization job that is currently running. You can't stop a scheduled synchronization job.",
        operationId: 'StopDataSourceSyncJob',
      },
    },
  )
