import { Elysia } from 'elysia'
import {
  ConcurrentRunsExceededExceptionSchema,
  EntityNotFoundExceptionSchema,
  GenericStringSchema,
  IdStringSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  ResourceNumberLimitExceededExceptionSchema,
  StartWorkflowRunRequestSchema,
  StartWorkflowRunResponseSchema,
  WorkflowRunPropertiesSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueStartworkflowrunModel } from './model'

export const xAmzTargetAwsglueStartworkflowrun = new Elysia()
  .model({
    ConcurrentRunsExceededException: ConcurrentRunsExceededExceptionSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GenericString: GenericStringSchema,
    IdString: IdStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    ResourceNumberLimitExceededException: ResourceNumberLimitExceededExceptionSchema,
    StartWorkflowRunRequest: StartWorkflowRunRequestSchema,
    StartWorkflowRunResponse: StartWorkflowRunResponseSchema,
    WorkflowRunProperties: WorkflowRunPropertiesSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.StartWorkflowRun', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueStartworkflowrunModel.StartWorkflowRunHeaders,
    body: 'StartWorkflowRunRequest',
    response: {
      200: 'StartWorkflowRunResponse',
      480: 'InvalidInputException',
      481: 'EntityNotFoundException',
      482: 'InternalServiceException',
      483: 'OperationTimeoutException',
      484: 'ResourceNumberLimitExceededException',
      485: 'ConcurrentRunsExceededException',
    },
    detail: {
      tags: [],
      description: 'Starts a new run of the specified workflow.',
      operationId: 'StartWorkflowRun',
    },
  })
