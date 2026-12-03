import { Elysia } from 'elysia'
import {
  AuthorizationDataSchema,
  Base64Schema,
  ExpirationTimestampSchema,
  GetAuthorizationTokenRequestSchema,
  GetAuthorizationTokenResponseSchema,
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
  UnsupportedCommandExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSpencerfrontendserviceGetauthorizationtokenModel } from './model'

export const xAmzTargetSpencerfrontendserviceGetauthorizationtoken = new Elysia()
  .model({
    AuthorizationData: AuthorizationDataSchema,
    Base64: Base64Schema,
    ExpirationTimestamp: ExpirationTimestampSchema,
    GetAuthorizationTokenRequest: GetAuthorizationTokenRequestSchema,
    GetAuthorizationTokenResponse: GetAuthorizationTokenResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ServerException: ServerExceptionSchema,
    UnsupportedCommandException: UnsupportedCommandExceptionSchema,
  })
  .post('/#X-Amz-Target=SpencerFrontendService.GetAuthorizationToken', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetSpencerfrontendserviceGetauthorizationtokenModel.GetAuthorizationTokenHeaders,
    body: 'GetAuthorizationTokenRequest',
    response: {
      200: 'GetAuthorizationTokenResponse',
      480: 'ServerException',
      481: 'InvalidParameterException',
      482: 'UnsupportedCommandException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves an authorization token. An authorization token represents your IAM authentication credentials. You can use it to access any Amazon ECR registry that your IAM principal has access to. The authorization token is valid for 12 hours. This API requires the <code>ecr-public:GetAuthorizationToken</code> and <code>sts:GetServiceBearerToken</code> permissions.',
      operationId: 'GetAuthorizationToken',
    },
  })
