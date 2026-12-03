import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AuthorizationExceptionSchema,
  DeleteTokenRequestSchema,
  DeleteTokenResponseSchema,
  RateLimitExceededExceptionSchema,
  RedirectExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServerInternalExceptionSchema,
  StringSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwslicensemanagerDeletetokenModel } from './model'

export const xAmzTargetAwslicensemanagerDeletetoken = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AuthorizationException: AuthorizationExceptionSchema,
    DeleteTokenRequest: DeleteTokenRequestSchema,
    DeleteTokenResponse: DeleteTokenResponseSchema,
    RateLimitExceededException: RateLimitExceededExceptionSchema,
    RedirectException: RedirectExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    String: StringSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSLicenseManager.DeleteToken', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwslicensemanagerDeletetokenModel.DeleteTokenHeaders,
    body: 'DeleteTokenRequest',
    response: {
      200: 'DeleteTokenResponse',
      480: 'ValidationException',
      481: 'AuthorizationException',
      482: 'AccessDeniedException',
      483: 'RateLimitExceededException',
      484: 'ServerInternalException',
      485: 'ResourceNotFoundException',
      486: 'RedirectException',
    },
    detail: {
      tags: [],
      description: 'Deletes the specified token. Must be called in the license home Region.',
      operationId: 'DeleteToken',
    },
  })
