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
import { XAmzTargetKinesisanalytics20180523ListtagsforresourceModel } from './model'

export const xAmzTargetKinesisanalytics20180523Listtagsforresource = new Elysia()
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
  .post('/#X-Amz-Target=KinesisAnalytics_20180523.ListTagsForResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetKinesisanalytics20180523ListtagsforresourceModel.ListTagsForResourceHeaders,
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
        'Retrieves the list of key-value tags assigned to the application. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/java/how-tagging.html">Using Tagging</a>.',
      operationId: 'ListTagsForResource',
    },
  })
