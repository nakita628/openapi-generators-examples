import { Elysia } from 'elysia'
import {
  ArnSchema,
  InvalidInputExceptionSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeListtagsforresourceModel } from './model'

export const xAmzTargetAmazonpersonalizeListtagsforresource = new Elysia()
  .model({
    Arn: ArnSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListTagsForResourceRequest: ListTagsForResourceRequestSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.ListTagsForResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonpersonalizeListtagsforresourceModel.ListTagsForResourceHeaders,
    body: 'ListTagsForResourceRequest',
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description:
        'Get a list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> attached to a resource.',
      operationId: 'ListTagsForResource',
    },
  })
