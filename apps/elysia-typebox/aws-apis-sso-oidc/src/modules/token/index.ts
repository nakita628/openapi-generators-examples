import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccessTokenSchema,
  AuthorizationPendingExceptionSchema,
  CreateTokenResponseSchema,
  ExpirationInSecondsSchema,
  ExpiredTokenExceptionSchema,
  IdTokenSchema,
  InternalServerExceptionSchema,
  InvalidClientExceptionSchema,
  InvalidGrantExceptionSchema,
  InvalidRequestExceptionSchema,
  InvalidScopeExceptionSchema,
  RefreshTokenSchema,
  ScopeSchema,
  SlowDownExceptionSchema,
  TokenTypeSchema,
  UnauthorizedClientExceptionSchema,
  UnsupportedGrantTypeExceptionSchema,
} from '../../components/schemas'
import { TokenModel } from './model'

export const token = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccessToken: AccessTokenSchema,
    AuthorizationPendingException: AuthorizationPendingExceptionSchema,
    CreateTokenResponse: CreateTokenResponseSchema,
    ExpirationInSeconds: ExpirationInSecondsSchema,
    ExpiredTokenException: ExpiredTokenExceptionSchema,
    IdToken: IdTokenSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidClientException: InvalidClientExceptionSchema,
    InvalidGrantException: InvalidGrantExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    InvalidScopeException: InvalidScopeExceptionSchema,
    RefreshToken: RefreshTokenSchema,
    Scope: ScopeSchema,
    SlowDownException: SlowDownExceptionSchema,
    TokenType: TokenTypeSchema,
    UnauthorizedClientException: UnauthorizedClientExceptionSchema,
    UnsupportedGrantTypeException: UnsupportedGrantTypeExceptionSchema,
  })
  .post('/token', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TokenModel.CreateTokenHeaders,
    body: TokenModel.CreateTokenBody,
    response: {
      200: 'CreateTokenResponse',
      480: 'InvalidRequestException',
      481: 'InvalidClientException',
      482: 'InvalidGrantException',
      483: 'UnauthorizedClientException',
      484: 'UnsupportedGrantTypeException',
      485: 'InvalidScopeException',
      486: 'AuthorizationPendingException',
      487: 'SlowDownException',
      488: 'AccessDeniedException',
      489: 'ExpiredTokenException',
      490: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Creates and returns an access token for the authorized client. The access token issued will be used to fetch short-term credentials for the assigned roles in the AWS account.',
      operationId: 'CreateToken',
    },
  })
