import { Elysia } from 'elysia'
import {
  BooleanObjectSchema,
  DeliveryStreamNameSchema,
  InvalidArgumentExceptionSchema,
  LimitExceededExceptionSchema,
  ListTagsForDeliveryStreamInputSchema,
  ListTagsForDeliveryStreamInputLimitSchema,
  ListTagsForDeliveryStreamOutputSchema,
  ListTagsForDeliveryStreamOutputTagListSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetFirehose20150804ListtagsfordeliverystreamModel } from './model'

export const xAmzTargetFirehose20150804Listtagsfordeliverystream = new Elysia()
  .model({
    BooleanObject: BooleanObjectSchema,
    DeliveryStreamName: DeliveryStreamNameSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListTagsForDeliveryStreamInput: ListTagsForDeliveryStreamInputSchema,
    ListTagsForDeliveryStreamInputLimit: ListTagsForDeliveryStreamInputLimitSchema,
    ListTagsForDeliveryStreamOutput: ListTagsForDeliveryStreamOutputSchema,
    ListTagsForDeliveryStreamOutputTagList: ListTagsForDeliveryStreamOutputTagListSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=Firehose_20150804.ListTagsForDeliveryStream', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetFirehose20150804ListtagsfordeliverystreamModel.ListTagsForDeliveryStreamHeaders,
    body: 'ListTagsForDeliveryStreamInput',
    response: {
      200: 'ListTagsForDeliveryStreamOutput',
      480: 'ResourceNotFoundException',
      481: 'InvalidArgumentException',
      482: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        'Lists the tags for the specified delivery stream. This operation has a limit of five transactions per second per account. ',
      operationId: 'ListTagsForDeliveryStream',
    },
  })
