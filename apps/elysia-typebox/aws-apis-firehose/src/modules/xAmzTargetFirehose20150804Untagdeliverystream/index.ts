import { Elysia } from 'elysia'
import {
  DeliveryStreamNameSchema,
  InvalidArgumentExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagKeySchema,
  TagKeyListSchema,
  UntagDeliveryStreamInputSchema,
  UntagDeliveryStreamOutputSchema,
} from '../../components/schemas'
import { XAmzTargetFirehose20150804UntagdeliverystreamModel } from './model'

export const xAmzTargetFirehose20150804Untagdeliverystream = new Elysia()
  .model({
    DeliveryStreamName: DeliveryStreamNameSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagKey: TagKeySchema,
    TagKeyList: TagKeyListSchema,
    UntagDeliveryStreamInput: UntagDeliveryStreamInputSchema,
    UntagDeliveryStreamOutput: UntagDeliveryStreamOutputSchema,
  })
  .post('/#X-Amz-Target=Firehose_20150804.UntagDeliveryStream', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetFirehose20150804UntagdeliverystreamModel.UntagDeliveryStreamHeaders,
    body: 'UntagDeliveryStreamInput',
    response: {
      200: 'UntagDeliveryStreamOutput',
      480: 'ResourceNotFoundException',
      481: 'ResourceInUseException',
      482: 'InvalidArgumentException',
      483: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        "<p>Removes tags from the specified delivery stream. Removed tags are deleted, and you can't recover them after this operation successfully completes.</p> <p>If you specify a tag that doesn't exist, the operation ignores it.</p> <p>This operation has a limit of five transactions per second per account. </p>",
      operationId: 'UntagDeliveryStream',
    },
  })
