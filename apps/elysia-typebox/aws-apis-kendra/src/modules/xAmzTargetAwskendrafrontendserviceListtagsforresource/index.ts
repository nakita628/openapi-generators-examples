import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AmazonResourceNameSchema,
  InternalServerExceptionSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  ResourceUnavailableExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceListtagsforresourceModel } from './model'

export const xAmzTargetAwskendrafrontendserviceListtagsforresource = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AmazonResourceName: AmazonResourceNameSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListTagsForResourceRequest: ListTagsForResourceRequestSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    ResourceUnavailableException: ResourceUnavailableExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSKendraFrontendService.ListTagsForResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwskendrafrontendserviceListtagsforresourceModel.ListTagsForResourceHeaders,
    body: 'ListTagsForResourceRequest',
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'ValidationException',
      481: 'ResourceUnavailableException',
      482: 'ThrottlingException',
      483: 'AccessDeniedException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Gets a list of tags associated with a specified resource. Indexes, FAQs, and data sources can have tags associated with them.',
      operationId: 'ListTagsForResource',
    },
  })
