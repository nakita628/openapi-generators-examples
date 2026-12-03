import { Elysia } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  InvalidArgumentExceptionSchema,
  KinesisAnalyticsARNSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagKeySchema,
  TagKeysSchema,
  TooManyTagsExceptionSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
} from '../../components/schemas'
import { XAmzTargetKinesisanalytics20180523UntagresourceModel } from './model'

export const xAmzTargetKinesisanalytics20180523Untagresource = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    KinesisAnalyticsARN: KinesisAnalyticsARNSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagKey: TagKeySchema,
    TagKeys: TagKeysSchema,
    TooManyTagsException: TooManyTagsExceptionSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
  })
  .post('/#X-Amz-Target=KinesisAnalytics_20180523.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetKinesisanalytics20180523UntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceRequest',
    response: {
      200: 'UntagResourceResponse',
      480: 'ResourceNotFoundException',
      481: 'ResourceInUseException',
      482: 'TooManyTagsException',
      483: 'InvalidArgumentException',
      484: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description:
        'Removes one or more tags from a Kinesis Data Analytics application. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/java/how-tagging.html">Using Tagging</a>.',
      operationId: 'UntagResource',
    },
  })
