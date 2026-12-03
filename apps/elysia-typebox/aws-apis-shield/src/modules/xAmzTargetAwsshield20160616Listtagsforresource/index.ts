import { Elysia } from 'elysia'
import {
  InternalErrorExceptionSchema,
  InvalidResourceExceptionSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  ResourceArnSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshield20160616ListtagsforresourceModel } from './model'

export const xAmzTargetAwsshield20160616Listtagsforresource = new Elysia()
  .model({
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidResourceException: InvalidResourceExceptionSchema,
    ListTagsForResourceRequest: ListTagsForResourceRequestSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    ResourceArn: ResourceArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=AWSShield_20160616.ListTagsForResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsshield20160616ListtagsforresourceModel.ListTagsForResourceHeaders,
    body: 'ListTagsForResourceRequest',
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'InternalErrorException',
      481: 'InvalidResourceException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Gets information about Amazon Web Services tags for a specified Amazon Resource Name (ARN) in Shield.',
      operationId: 'ListTagsForResource',
    },
  })
