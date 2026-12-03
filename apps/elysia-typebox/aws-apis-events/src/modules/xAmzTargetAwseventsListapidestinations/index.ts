import { Elysia } from 'elysia'
import {
  ApiDestinationSchema,
  ApiDestinationArnSchema,
  ApiDestinationHttpMethodSchema,
  ApiDestinationInvocationRateLimitPerSecondSchema,
  ApiDestinationNameSchema,
  ApiDestinationResponseListSchema,
  ApiDestinationStateSchema,
  ConnectionArnSchema,
  HttpsEndpointSchema,
  InternalExceptionSchema,
  LimitMax100Schema,
  ListApiDestinationsRequestSchema,
  ListApiDestinationsResponseSchema,
  NextTokenSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsListapidestinationsModel } from './model'

export const xAmzTargetAwseventsListapidestinations = new Elysia()
  .model({
    ApiDestination: ApiDestinationSchema,
    ApiDestinationArn: ApiDestinationArnSchema,
    ApiDestinationHttpMethod: ApiDestinationHttpMethodSchema,
    ApiDestinationInvocationRateLimitPerSecond: ApiDestinationInvocationRateLimitPerSecondSchema,
    ApiDestinationName: ApiDestinationNameSchema,
    ApiDestinationResponseList: ApiDestinationResponseListSchema,
    ApiDestinationState: ApiDestinationStateSchema,
    ConnectionArn: ConnectionArnSchema,
    HttpsEndpoint: HttpsEndpointSchema,
    InternalException: InternalExceptionSchema,
    LimitMax100: LimitMax100Schema,
    ListApiDestinationsRequest: ListApiDestinationsRequestSchema,
    ListApiDestinationsResponse: ListApiDestinationsResponseSchema,
    NextToken: NextTokenSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.ListApiDestinations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsListapidestinationsModel.ListApiDestinationsHeaders,
    body: 'ListApiDestinationsRequest',
    response: { 200: 'ListApiDestinationsResponse', 480: 'InternalException' },
    detail: {
      tags: [],
      description: 'Retrieves a list of API destination in the account in the current Region.',
      operationId: 'ListApiDestinations',
    },
  })
