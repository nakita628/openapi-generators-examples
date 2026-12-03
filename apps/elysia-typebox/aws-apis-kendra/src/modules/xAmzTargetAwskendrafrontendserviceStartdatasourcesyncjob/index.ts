import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DataSourceIdSchema,
  IndexIdSchema,
  InternalServerExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StartDataSourceSyncJobRequestSchema,
  StartDataSourceSyncJobResponseSchema,
  StringSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceStartdatasourcesyncjobModel } from './model'

export const xAmzTargetAwskendrafrontendserviceStartdatasourcesyncjob = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DataSourceId: DataSourceIdSchema,
    IndexId: IndexIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StartDataSourceSyncJobRequest: StartDataSourceSyncJobRequestSchema,
    StartDataSourceSyncJobResponse: StartDataSourceSyncJobResponseSchema,
    String: StringSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSKendraFrontendService.StartDataSourceSyncJob',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwskendrafrontendserviceStartdatasourcesyncjobModel.StartDataSourceSyncJobHeaders,
      body: 'StartDataSourceSyncJobRequest',
      response: {
        200: 'StartDataSourceSyncJobResponse',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'ResourceInUseException',
        483: 'ThrottlingException',
        484: 'AccessDeniedException',
        485: 'ConflictException',
        486: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          'Starts a synchronization job for a data source connector. If a synchronization job is already in progress, Amazon Kendra returns a <code>ResourceInUseException</code> exception.',
        operationId: 'StartDataSourceSyncJob',
      },
    },
  )
