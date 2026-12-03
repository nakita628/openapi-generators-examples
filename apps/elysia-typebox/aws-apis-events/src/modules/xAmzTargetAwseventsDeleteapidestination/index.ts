import { Elysia } from 'elysia'
import {
  ApiDestinationNameSchema,
  ConcurrentModificationExceptionSchema,
  DeleteApiDestinationRequestSchema,
  DeleteApiDestinationResponseSchema,
  InternalExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsDeleteapidestinationModel } from './model'

export const xAmzTargetAwseventsDeleteapidestination = new Elysia()
  .model({
    ApiDestinationName: ApiDestinationNameSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteApiDestinationRequest: DeleteApiDestinationRequestSchema,
    DeleteApiDestinationResponse: DeleteApiDestinationResponseSchema,
    InternalException: InternalExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.DeleteApiDestination', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsDeleteapidestinationModel.DeleteApiDestinationHeaders,
    body: 'DeleteApiDestinationRequest',
    response: {
      200: 'DeleteApiDestinationResponse',
      480: 'ConcurrentModificationException',
      481: 'ResourceNotFoundException',
      482: 'InternalException',
    },
    detail: {
      tags: [],
      description: 'Deletes the specified API destination.',
      operationId: 'DeleteApiDestination',
    },
  })
