import { Elysia } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  DeleteTriggerRequestSchema,
  DeleteTriggerResponseSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueDeletetriggerModel } from './model'

export const xAmzTargetAwsglueDeletetrigger = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteTriggerRequest: DeleteTriggerRequestSchema,
    DeleteTriggerResponse: DeleteTriggerResponseSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.DeleteTrigger', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueDeletetriggerModel.DeleteTriggerHeaders,
    body: 'DeleteTriggerRequest',
    response: {
      200: 'DeleteTriggerResponse',
      480: 'InvalidInputException',
      481: 'InternalServiceException',
      482: 'OperationTimeoutException',
      483: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a specified trigger. If the trigger is not found, no exception is thrown.',
      operationId: 'DeleteTrigger',
    },
  })
