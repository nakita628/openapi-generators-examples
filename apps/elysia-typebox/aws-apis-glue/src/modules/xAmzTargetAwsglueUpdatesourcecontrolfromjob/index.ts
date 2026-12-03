import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AlreadyExistsExceptionSchema,
  AuthTokenStringSchema,
  CommitIdStringSchema,
  EntityNotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  SourceControlAuthStrategySchema,
  SourceControlProviderSchema,
  UpdateSourceControlFromJobRequestSchema,
  UpdateSourceControlFromJobResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueUpdatesourcecontrolfromjobModel } from './model'

export const xAmzTargetAwsglueUpdatesourcecontrolfromjob = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AlreadyExistsException: AlreadyExistsExceptionSchema,
    AuthTokenString: AuthTokenStringSchema,
    CommitIdString: CommitIdStringSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    SourceControlAuthStrategy: SourceControlAuthStrategySchema,
    SourceControlProvider: SourceControlProviderSchema,
    UpdateSourceControlFromJobRequest: UpdateSourceControlFromJobRequestSchema,
    UpdateSourceControlFromJobResponse: UpdateSourceControlFromJobResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.UpdateSourceControlFromJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueUpdatesourcecontrolfromjobModel.UpdateSourceControlFromJobHeaders,
    body: 'UpdateSourceControlFromJobRequest',
    response: {
      200: 'UpdateSourceControlFromJobResponse',
      480: 'AccessDeniedException',
      481: 'AlreadyExistsException',
      482: 'InvalidInputException',
      483: 'ValidationException',
      484: 'EntityNotFoundException',
      485: 'InternalServiceException',
      486: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description:
        '<p>Synchronizes a job to the source control repository. This operation takes the job artifacts from the Glue internal stores and makes a commit to the remote repository that is configured on the job.</p> <p>This API supports optional parameters which take in the repository information.</p>',
      operationId: 'UpdateSourceControlFromJob',
    },
  })
