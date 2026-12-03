import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  UntagResourceRequestSchema,
  UntagResourceResultSchema,
  ValidationExceptionSchema,
  FraudDetectorArnSchema,
  TagKeySchema,
  TagKeyListSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeUntagresourceModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeUntagresource = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
    UntagResourceResult: UntagResourceResultSchema,
    ValidationException: ValidationExceptionSchema,
    FraudDetectorArn: FraudDetectorArnSchema,
    TagKey: TagKeySchema,
    TagKeyList: TagKeyListSchema,
  })
  .post('/#X-Amz-Target=AWSHawksNestServiceFacade.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwshawksnestservicefacadeUntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceRequest',
    response: {
      200: 'UntagResourceResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'ThrottlingException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Removes tags from a resource.',
      operationId: 'UntagResource',
    },
  })
