import { Elysia } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  EntityNotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  StopTriggerRequestSchema,
  StopTriggerResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueStoptriggerModel } from './model'

export const xAmzTargetAwsglueStoptrigger = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    StopTriggerRequest: StopTriggerRequestSchema,
    StopTriggerResponse: StopTriggerResponseSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.StopTrigger', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueStoptriggerModel.StopTriggerHeaders,
    body: 'StopTriggerRequest',
    response: {
      200: 'StopTriggerResponse',
      480: 'InvalidInputException',
      481: 'InternalServiceException',
      482: 'EntityNotFoundException',
      483: 'OperationTimeoutException',
      484: 'ConcurrentModificationException',
    },
    detail: { tags: [], description: 'Stops a specified trigger.', operationId: 'StopTrigger' },
  })
