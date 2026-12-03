import { Elysia } from 'elysia'
import {
  DeleteDevEndpointRequestSchema,
  DeleteDevEndpointResponseSchema,
  EntityNotFoundExceptionSchema,
  GenericStringSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  OperationTimeoutExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueDeletedevendpointModel } from './model'

export const xAmzTargetAwsglueDeletedevendpoint = new Elysia()
  .model({
    DeleteDevEndpointRequest: DeleteDevEndpointRequestSchema,
    DeleteDevEndpointResponse: DeleteDevEndpointResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GenericString: GenericStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.DeleteDevEndpoint', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueDeletedevendpointModel.DeleteDevEndpointHeaders,
    body: 'DeleteDevEndpointRequest',
    response: {
      200: 'DeleteDevEndpointResponse',
      480: 'EntityNotFoundException',
      481: 'InternalServiceException',
      482: 'OperationTimeoutException',
      483: 'InvalidInputException',
    },
    detail: {
      tags: [],
      description: 'Deletes a specified development endpoint.',
      operationId: 'DeleteDevEndpoint',
    },
  })
