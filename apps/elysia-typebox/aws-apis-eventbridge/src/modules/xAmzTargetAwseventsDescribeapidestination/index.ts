import { Elysia } from 'elysia'
import {
  ApiDestinationArnSchema,
  ApiDestinationDescriptionSchema,
  ApiDestinationHttpMethodSchema,
  ApiDestinationInvocationRateLimitPerSecondSchema,
  ApiDestinationNameSchema,
  ApiDestinationStateSchema,
  ConnectionArnSchema,
  DescribeApiDestinationRequestSchema,
  DescribeApiDestinationResponseSchema,
  HttpsEndpointSchema,
  InternalExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsDescribeapidestinationModel } from './model'

export const xAmzTargetAwseventsDescribeapidestination = new Elysia()
  .model({
    ApiDestinationArn: ApiDestinationArnSchema,
    ApiDestinationDescription: ApiDestinationDescriptionSchema,
    ApiDestinationHttpMethod: ApiDestinationHttpMethodSchema,
    ApiDestinationInvocationRateLimitPerSecond: ApiDestinationInvocationRateLimitPerSecondSchema,
    ApiDestinationName: ApiDestinationNameSchema,
    ApiDestinationState: ApiDestinationStateSchema,
    ConnectionArn: ConnectionArnSchema,
    DescribeApiDestinationRequest: DescribeApiDestinationRequestSchema,
    DescribeApiDestinationResponse: DescribeApiDestinationResponseSchema,
    HttpsEndpoint: HttpsEndpointSchema,
    InternalException: InternalExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.DescribeApiDestination', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsDescribeapidestinationModel.DescribeApiDestinationHeaders,
    body: 'DescribeApiDestinationRequest',
    response: {
      200: 'DescribeApiDestinationResponse',
      480: 'ResourceNotFoundException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description: 'Retrieves details about an API destination.',
      operationId: 'DescribeApiDestination',
    },
  })
