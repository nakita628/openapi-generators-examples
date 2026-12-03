import { Elysia } from 'elysia'
import {
  ConcurrentRunsExceededExceptionSchema,
  EntityNotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  ResourceNumberLimitExceededExceptionSchema,
  StartTriggerRequestSchema,
  StartTriggerResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueStarttriggerModel } from './model'

export const xAmzTargetAwsglueStarttrigger = new Elysia()
  .model({
    ConcurrentRunsExceededException: ConcurrentRunsExceededExceptionSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    ResourceNumberLimitExceededException: ResourceNumberLimitExceededExceptionSchema,
    StartTriggerRequest: StartTriggerRequestSchema,
    StartTriggerResponse: StartTriggerResponseSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.StartTrigger', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueStarttriggerModel.StartTriggerHeaders,
    body: 'StartTriggerRequest',
    response: {
      200: 'StartTriggerResponse',
      480: 'InvalidInputException',
      481: 'InternalServiceException',
      482: 'EntityNotFoundException',
      483: 'OperationTimeoutException',
      484: 'ResourceNumberLimitExceededException',
      485: 'ConcurrentRunsExceededException',
    },
    detail: {
      tags: [],
      description:
        'Starts an existing trigger. See <a href="https://docs.aws.amazon.com/glue/latest/dg/trigger-job.html">Triggering Jobs</a> for information about how different types of trigger are started.',
      operationId: 'StartTrigger',
    },
  })
