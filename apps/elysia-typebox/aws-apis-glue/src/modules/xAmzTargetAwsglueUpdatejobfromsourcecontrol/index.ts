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
  UpdateJobFromSourceControlRequestSchema,
  UpdateJobFromSourceControlResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueUpdatejobfromsourcecontrolModel } from './model'

export const xAmzTargetAwsglueUpdatejobfromsourcecontrol = new Elysia()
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
    UpdateJobFromSourceControlRequest: UpdateJobFromSourceControlRequestSchema,
    UpdateJobFromSourceControlResponse: UpdateJobFromSourceControlResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.UpdateJobFromSourceControl', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueUpdatejobfromsourcecontrolModel.UpdateJobFromSourceControlHeaders,
    body: 'UpdateJobFromSourceControlRequest',
    response: {
      200: 'UpdateJobFromSourceControlResponse',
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
        '<p>Synchronizes a job from the source control repository. This operation takes the job artifacts that are located in the remote repository and updates the Glue internal stores with these artifacts.</p> <p>This API supports optional parameters which take in the repository information.</p>',
      operationId: 'UpdateJobFromSourceControl',
    },
  })
