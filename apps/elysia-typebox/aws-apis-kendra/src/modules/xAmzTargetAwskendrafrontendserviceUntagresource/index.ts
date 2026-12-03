import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AmazonResourceNameSchema,
  InternalServerExceptionSchema,
  ResourceUnavailableExceptionSchema,
  TagKeySchema,
  TagKeyListSchema,
  ThrottlingExceptionSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceUntagresourceModel } from './model'

export const xAmzTargetAwskendrafrontendserviceUntagresource = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AmazonResourceName: AmazonResourceNameSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceUnavailableException: ResourceUnavailableExceptionSchema,
    TagKey: TagKeySchema,
    TagKeyList: TagKeyListSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSKendraFrontendService.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwskendrafrontendserviceUntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceRequest',
    response: {
      200: 'UntagResourceResponse',
      480: 'ValidationException',
      481: 'ResourceUnavailableException',
      482: 'ThrottlingException',
      483: 'AccessDeniedException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Removes a tag from an index, FAQ, or a data source.',
      operationId: 'UntagResource',
    },
  })
