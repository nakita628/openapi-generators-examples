import { Elysia } from 'elysia'
import {
  ApiDestinationArnSchema,
  ApiDestinationDescriptionSchema,
  ApiDestinationHttpMethodSchema,
  ApiDestinationInvocationRateLimitPerSecondSchema,
  ApiDestinationNameSchema,
  ApiDestinationStateSchema,
  ConnectionArnSchema,
  CreateApiDestinationRequestSchema,
  CreateApiDestinationResponseSchema,
  HttpsEndpointSchema,
  InternalExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsCreateapidestinationModel } from './model'

export const xAmzTargetAwseventsCreateapidestination = new Elysia()
  .model({
    ApiDestinationArn: ApiDestinationArnSchema,
    ApiDestinationDescription: ApiDestinationDescriptionSchema,
    ApiDestinationHttpMethod: ApiDestinationHttpMethodSchema,
    ApiDestinationInvocationRateLimitPerSecond: ApiDestinationInvocationRateLimitPerSecondSchema,
    ApiDestinationName: ApiDestinationNameSchema,
    ApiDestinationState: ApiDestinationStateSchema,
    ConnectionArn: ConnectionArnSchema,
    CreateApiDestinationRequest: CreateApiDestinationRequestSchema,
    CreateApiDestinationResponse: CreateApiDestinationResponseSchema,
    HttpsEndpoint: HttpsEndpointSchema,
    InternalException: InternalExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.CreateApiDestination', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsCreateapidestinationModel.CreateApiDestinationHeaders,
    body: 'CreateApiDestinationRequest',
    response: {
      200: 'CreateApiDestinationResponse',
      480: 'ResourceAlreadyExistsException',
      481: 'ResourceNotFoundException',
      482: 'LimitExceededException',
      483: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        'Creates an API destination, which is an HTTP invocation endpoint configured as a target for events.',
      operationId: 'CreateApiDestination',
    },
  })
