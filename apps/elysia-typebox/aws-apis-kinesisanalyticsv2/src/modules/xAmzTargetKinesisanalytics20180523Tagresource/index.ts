import { Elysia } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  InvalidArgumentExceptionSchema,
  KinesisAnalyticsARNSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TagValueSchema,
  TagsSchema,
  TooManyTagsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetKinesisanalytics20180523TagresourceModel } from './model'

export const xAmzTargetKinesisanalytics20180523Tagresource = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    KinesisAnalyticsARN: KinesisAnalyticsARNSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagResourceRequest: TagResourceRequestSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    TooManyTagsException: TooManyTagsExceptionSchema,
  })
  .post('/#X-Amz-Target=KinesisAnalytics_20180523.TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetKinesisanalytics20180523TagresourceModel.TagResourceHeaders,
    body: 'TagResourceRequest',
    response: {
      200: 'TagResourceResponse',
      480: 'ResourceNotFoundException',
      481: 'ResourceInUseException',
      482: 'TooManyTagsException',
      483: 'InvalidArgumentException',
      484: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description:
        'Adds one or more key-value tags to a Kinesis Data Analytics application. Note that the maximum number of application tags includes system tags. The maximum number of user-defined application tags is 50. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/java/how-tagging.html">Using Tagging</a>.',
      operationId: 'TagResource',
    },
  })
