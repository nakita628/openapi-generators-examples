import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AuthorizationExceptionSchema,
  InvalidParameterValueExceptionSchema,
  RateLimitExceededExceptionSchema,
  ServerInternalExceptionSchema,
  StringSchema,
  TagKeyListSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwslicensemanagerUntagresourceModel } from './model'

export const xAmzTargetAwslicensemanagerUntagresource = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AuthorizationException: AuthorizationExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    RateLimitExceededException: RateLimitExceededExceptionSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    String: StringSchema,
    TagKeyList: TagKeyListSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
  })
  .post('/#X-Amz-Target=AWSLicenseManager.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwslicensemanagerUntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceRequest',
    response: {
      200: 'UntagResourceResponse',
      480: 'InvalidParameterValueException',
      481: 'ServerInternalException',
      482: 'AuthorizationException',
      483: 'AccessDeniedException',
      484: 'RateLimitExceededException',
    },
    detail: {
      tags: [],
      description: 'Removes the specified tags from the specified license configuration.',
      operationId: 'UntagResource',
    },
  })
