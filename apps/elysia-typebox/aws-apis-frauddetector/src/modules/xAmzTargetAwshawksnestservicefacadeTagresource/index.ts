import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagResourceRequestSchema,
  TagResourceResultSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  FraudDetectorArnSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeTagresourceModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeTagresource = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagResourceRequest: TagResourceRequestSchema,
    TagResourceResult: TagResourceResultSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    FraudDetectorArn: FraudDetectorArnSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=AWSHawksNestServiceFacade.TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwshawksnestservicefacadeTagresourceModel.TagResourceHeaders,
    body: 'TagResourceRequest',
    response: {
      200: 'TagResourceResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'ThrottlingException',
      483: 'AccessDeniedException',
    },
    detail: { tags: [], description: 'Assigns tags to a resource.', operationId: 'TagResource' },
  })
