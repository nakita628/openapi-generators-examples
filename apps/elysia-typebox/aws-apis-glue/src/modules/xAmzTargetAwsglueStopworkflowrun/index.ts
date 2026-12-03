import { Elysia } from 'elysia'
import {
  EntityNotFoundExceptionSchema,
  IdStringSchema,
  IllegalWorkflowStateExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  StopWorkflowRunRequestSchema,
  StopWorkflowRunResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueStopworkflowrunModel } from './model'

export const xAmzTargetAwsglueStopworkflowrun = new Elysia()
  .model({
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    IdString: IdStringSchema,
    IllegalWorkflowStateException: IllegalWorkflowStateExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    StopWorkflowRunRequest: StopWorkflowRunRequestSchema,
    StopWorkflowRunResponse: StopWorkflowRunResponseSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.StopWorkflowRun', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueStopworkflowrunModel.StopWorkflowRunHeaders,
    body: 'StopWorkflowRunRequest',
    response: {
      200: 'StopWorkflowRunResponse',
      480: 'InvalidInputException',
      481: 'EntityNotFoundException',
      482: 'InternalServiceException',
      483: 'OperationTimeoutException',
      484: 'IllegalWorkflowStateException',
    },
    detail: {
      tags: [],
      description: 'Stops the execution of the specified workflow run.',
      operationId: 'StopWorkflowRun',
    },
  })
