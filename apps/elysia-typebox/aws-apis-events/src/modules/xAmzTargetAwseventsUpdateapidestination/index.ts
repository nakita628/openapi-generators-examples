import { Elysia } from 'elysia'
import {
  ApiDestinationArnSchema,
  ApiDestinationDescriptionSchema,
  ApiDestinationHttpMethodSchema,
  ApiDestinationInvocationRateLimitPerSecondSchema,
  ApiDestinationNameSchema,
  ApiDestinationStateSchema,
  ConcurrentModificationExceptionSchema,
  ConnectionArnSchema,
  HttpsEndpointSchema,
  InternalExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TimestampSchema,
  UpdateApiDestinationRequestSchema,
  UpdateApiDestinationResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsUpdateapidestinationModel } from './model'

export const xAmzTargetAwseventsUpdateapidestination = new Elysia()
  .model({
    ApiDestinationArn: ApiDestinationArnSchema,
    ApiDestinationDescription: ApiDestinationDescriptionSchema,
    ApiDestinationHttpMethod: ApiDestinationHttpMethodSchema,
    ApiDestinationInvocationRateLimitPerSecond: ApiDestinationInvocationRateLimitPerSecondSchema,
    ApiDestinationName: ApiDestinationNameSchema,
    ApiDestinationState: ApiDestinationStateSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    ConnectionArn: ConnectionArnSchema,
    HttpsEndpoint: HttpsEndpointSchema,
    InternalException: InternalExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Timestamp: TimestampSchema,
    UpdateApiDestinationRequest: UpdateApiDestinationRequestSchema,
    UpdateApiDestinationResponse: UpdateApiDestinationResponseSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.UpdateApiDestination', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsUpdateapidestinationModel.UpdateApiDestinationHeaders,
    body: 'UpdateApiDestinationRequest',
    response: {
      200: 'UpdateApiDestinationResponse',
      480: 'ConcurrentModificationException',
      481: 'ResourceNotFoundException',
      482: 'InternalException',
      483: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description: 'Updates an API destination.',
      operationId: 'UpdateApiDestination',
    },
  })
