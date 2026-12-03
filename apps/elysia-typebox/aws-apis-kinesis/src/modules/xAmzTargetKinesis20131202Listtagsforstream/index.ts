import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BooleanObjectSchema,
  InvalidArgumentExceptionSchema,
  LimitExceededExceptionSchema,
  ListTagsForStreamInputSchema,
  ListTagsForStreamInputLimitSchema,
  ListTagsForStreamOutputSchema,
  ResourceNotFoundExceptionSchema,
  StreamARNSchema,
  StreamNameSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetKinesis20131202ListtagsforstreamModel } from './model'

export const xAmzTargetKinesis20131202Listtagsforstream = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    BooleanObject: BooleanObjectSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListTagsForStreamInput: ListTagsForStreamInputSchema,
    ListTagsForStreamInputLimit: ListTagsForStreamInputLimitSchema,
    ListTagsForStreamOutput: ListTagsForStreamOutputSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StreamARN: StreamARNSchema,
    StreamName: StreamNameSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=Kinesis_20131202.ListTagsForStream', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetKinesis20131202ListtagsforstreamModel.ListTagsForStreamHeaders,
    body: 'ListTagsForStreamInput',
    response: {
      200: 'ListTagsForStreamOutput',
      480: 'ResourceNotFoundException',
      481: 'InvalidArgumentException',
      482: 'LimitExceededException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists the tags for the specified Kinesis data stream. This operation has a limit of five transactions per second per account.</p> <note> <p>When invoking this API, it is recommended you use the <code>StreamARN</code> input parameter rather than the <code>StreamName</code> input parameter.</p> </note>',
      operationId: 'ListTagsForStream',
    },
  })
