import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  ArnListSchema,
  AuthorizationExceptionSchema,
  ClientTokenSchema,
  CreateTokenRequestSchema,
  CreateTokenResponseSchema,
  IntegerSchema,
  MaxSize3StringListSchema,
  RateLimitExceededExceptionSchema,
  RedirectExceptionSchema,
  ResourceLimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServerInternalExceptionSchema,
  StringSchema,
  TokenStringSchema,
  TokenTypeSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwslicensemanagerCreatetokenModel } from './model'

export const xAmzTargetAwslicensemanagerCreatetoken = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    ArnList: ArnListSchema,
    AuthorizationException: AuthorizationExceptionSchema,
    ClientToken: ClientTokenSchema,
    CreateTokenRequest: CreateTokenRequestSchema,
    CreateTokenResponse: CreateTokenResponseSchema,
    Integer: IntegerSchema,
    MaxSize3StringList: MaxSize3StringListSchema,
    RateLimitExceededException: RateLimitExceededExceptionSchema,
    RedirectException: RedirectExceptionSchema,
    ResourceLimitExceededException: ResourceLimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    String: StringSchema,
    TokenString: TokenStringSchema,
    TokenType: TokenTypeSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSLicenseManager.CreateToken', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwslicensemanagerCreatetokenModel.CreateTokenHeaders,
    body: 'CreateTokenRequest',
    response: {
      200: 'CreateTokenResponse',
      480: 'ValidationException',
      481: 'AuthorizationException',
      482: 'AccessDeniedException',
      483: 'RateLimitExceededException',
      484: 'ResourceLimitExceededException',
      485: 'ServerInternalException',
      486: 'ResourceNotFoundException',
      487: 'RedirectException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a long-lived token.</p> <p>A refresh token is a JWT token used to get an access token. With an access token, you can call AssumeRoleWithWebIdentity to get role credentials that you can use to call License Manager to manage the specified license.</p>',
      operationId: 'CreateToken',
    },
  })
