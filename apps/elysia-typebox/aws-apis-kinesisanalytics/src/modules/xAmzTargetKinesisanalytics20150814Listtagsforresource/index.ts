import { Elysia } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  InvalidArgumentExceptionSchema,
  KinesisAnalyticsARNSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
} from '../../components/schemas'
import { XAmzTargetKinesisanalytics20150814ListtagsforresourceModel } from './model'

export const xAmzTargetKinesisanalytics20150814Listtagsforresource = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    KinesisAnalyticsARN: KinesisAnalyticsARNSchema,
    ListTagsForResourceRequest: ListTagsForResourceRequestSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
  })
  .post('/#X-Amz-Target=KinesisAnalytics_20150814.ListTagsForResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetKinesisanalytics20150814ListtagsforresourceModel.ListTagsForResourceHeaders,
    body: 'ListTagsForResourceRequest',
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidArgumentException',
      482: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves the list of key-value tags assigned to the application. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-tagging.html">Using Tagging</a>.',
      operationId: 'ListTagsForResource',
    },
  })
