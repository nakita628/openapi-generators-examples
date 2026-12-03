import { Elysia } from 'elysia'
import {
  ArnSchema,
  InternalExceptionSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsListtagsforresourceModel } from './model'

export const xAmzTargetAwseventsListtagsforresource = new Elysia()
  .model({
    Arn: ArnSchema,
    InternalException: InternalExceptionSchema,
    ListTagsForResourceRequest: ListTagsForResourceRequestSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.ListTagsForResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsListtagsforresourceModel.ListTagsForResourceHeaders,
    body: 'ListTagsForResourceRequest',
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'ResourceNotFoundException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        'Displays the tags associated with an EventBridge resource. In EventBridge, rules and event buses can be tagged.',
      operationId: 'ListTagsForResource',
    },
  })
