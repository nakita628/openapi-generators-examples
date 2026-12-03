import { Elysia } from 'elysia'
import {
  CloudHsmAccessDeniedExceptionSchema,
  CloudHsmInternalFailureExceptionSchema,
  CloudHsmInvalidRequestExceptionSchema,
  CloudHsmResourceNotFoundExceptionSchema,
  CloudHsmServiceExceptionSchema,
  CloudHsmTagExceptionSchema,
  ListTagsRequestSchema,
  ListTagsResponseSchema,
  MaxSizeSchema,
  NextTokenSchema,
  ResourceIdSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetBaldrapiserviceListtagsModel } from './model'

export const xAmzTargetBaldrapiserviceListtags = new Elysia()
  .model({
    CloudHsmAccessDeniedException: CloudHsmAccessDeniedExceptionSchema,
    CloudHsmInternalFailureException: CloudHsmInternalFailureExceptionSchema,
    CloudHsmInvalidRequestException: CloudHsmInvalidRequestExceptionSchema,
    CloudHsmResourceNotFoundException: CloudHsmResourceNotFoundExceptionSchema,
    CloudHsmServiceException: CloudHsmServiceExceptionSchema,
    CloudHsmTagException: CloudHsmTagExceptionSchema,
    ListTagsRequest: ListTagsRequestSchema,
    ListTagsResponse: ListTagsResponseSchema,
    MaxSize: MaxSizeSchema,
    NextToken: NextTokenSchema,
    ResourceId: ResourceIdSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=BaldrApiService.ListTags', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetBaldrapiserviceListtagsModel.ListTagsQuery,
    headers: XAmzTargetBaldrapiserviceListtagsModel.ListTagsHeaders,
    body: 'ListTagsRequest',
    response: {
      200: 'ListTagsResponse',
      480: 'CloudHsmAccessDeniedException',
      481: 'CloudHsmInternalFailureException',
      482: 'CloudHsmInvalidRequestException',
      483: 'CloudHsmResourceNotFoundException',
      484: 'CloudHsmServiceException',
      485: 'CloudHsmTagException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets a list of tags for the specified AWS CloudHSM cluster.</p> <p>This is a paginated operation, which means that each response might contain only a subset of all the tags. When the response contains only a subset of tags, it includes a <code>NextToken</code> value. Use this value in a subsequent <code>ListTags</code> request to get more tags. When you receive a response with no <code>NextToken</code> (or an empty or null value), that means there are no more tags to get.</p>',
      operationId: 'ListTags',
    },
  })
