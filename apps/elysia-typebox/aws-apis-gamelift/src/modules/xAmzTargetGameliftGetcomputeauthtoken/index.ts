import { Elysia } from 'elysia'
import {
  ComputeArnSchema,
  ComputeAuthTokenSchema,
  ComputeNameOrArnSchema,
  FleetArnSchema,
  FleetIdOrArnSchema,
  GetComputeAuthTokenInputSchema,
  GetComputeAuthTokenOutputSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  NotFoundExceptionSchema,
  TimestampSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftGetcomputeauthtokenModel } from './model'

export const xAmzTargetGameliftGetcomputeauthtoken = new Elysia()
  .model({
    ComputeArn: ComputeArnSchema,
    ComputeAuthToken: ComputeAuthTokenSchema,
    ComputeNameOrArn: ComputeNameOrArnSchema,
    FleetArn: FleetArnSchema,
    FleetIdOrArn: FleetIdOrArnSchema,
    GetComputeAuthTokenInput: GetComputeAuthTokenInputSchema,
    GetComputeAuthTokenOutput: GetComputeAuthTokenOutputSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    Timestamp: TimestampSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.GetComputeAuthToken', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGameliftGetcomputeauthtokenModel.GetComputeAuthTokenHeaders,
    body: 'GetComputeAuthTokenInput',
    response: {
      200: 'GetComputeAuthTokenOutput',
      480: 'UnauthorizedException',
      481: 'InvalidRequestException',
      482: 'NotFoundException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        'Requests an authentication token from Amazon GameLift. The authentication token is used by your game server to authenticate with Amazon GameLift. Each authentication token has an expiration time. To continue using the compute resource to host your game server, regularly retrieve a new authorization token.',
      operationId: 'GetComputeAuthToken',
    },
  })
