import { Elysia } from 'elysia'
import {
  ArnSchema,
  LimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResourceTagSchema,
  ResourceTagKeySchema,
  ResourceTagListSchema,
  ResourceTagValueSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TooManyTagsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsinsightsindexserviceTagresourceModel } from './model'

export const xAmzTargetAwsinsightsindexserviceTagresource = new Elysia()
  .model({
    Arn: ArnSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceTag: ResourceTagSchema,
    ResourceTagKey: ResourceTagKeySchema,
    ResourceTagList: ResourceTagListSchema,
    ResourceTagValue: ResourceTagValueSchema,
    TagResourceRequest: TagResourceRequestSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TooManyTagsException: TooManyTagsExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSInsightsIndexService.TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsinsightsindexserviceTagresourceModel.TagResourceHeaders,
    body: 'TagResourceRequest',
    response: {
      200: 'TagResourceResponse',
      480: 'ResourceNotFoundException',
      481: 'TooManyTagsException',
      482: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>An API operation for adding one or more tags (key-value pairs) to a resource.</p> <p>You can use the <code>TagResource</code> operation with a resource that already has tags. If you specify a new tag key for the resource, this tag is appended to the list of tags associated with the resource. If you specify a tag key that is already associated with the resource, the new tag value you specify replaces the previous value for that tag.</p> <p>Although the maximum number of array members is 200, user-tag maximum is 50. The remaining are reserved for Amazon Web Services use.</p>',
      operationId: 'TagResource',
    },
  })
