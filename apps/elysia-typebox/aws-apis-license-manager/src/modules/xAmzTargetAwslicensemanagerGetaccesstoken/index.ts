import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AuthorizationExceptionSchema,
  GetAccessTokenRequestSchema,
  GetAccessTokenResponseSchema,
  MaxSize3StringListSchema,
  RateLimitExceededExceptionSchema,
  ServerInternalExceptionSchema,
  StringSchema,
  TokenStringSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwslicensemanagerGetaccesstokenModel } from './model'

export const xAmzTargetAwslicensemanagerGetaccesstoken = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AuthorizationException: AuthorizationExceptionSchema,
    GetAccessTokenRequest: GetAccessTokenRequestSchema,
    GetAccessTokenResponse: GetAccessTokenResponseSchema,
    MaxSize3StringList: MaxSize3StringListSchema,
    RateLimitExceededException: RateLimitExceededExceptionSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    String: StringSchema,
    TokenString: TokenStringSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSLicenseManager.GetAccessToken', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwslicensemanagerGetaccesstokenModel.GetAccessTokenHeaders,
    body: 'GetAccessTokenRequest',
    response: {
      200: 'GetAccessTokenResponse',
      480: 'ValidationException',
      481: 'AuthorizationException',
      482: 'AccessDeniedException',
      483: 'RateLimitExceededException',
      484: 'ServerInternalException',
    },
    detail: {
      tags: [],
      description:
        'Gets a temporary access token to use with AssumeRoleWithWebIdentity. Access tokens are valid for one hour.',
      operationId: 'GetAccessToken',
    },
  })
