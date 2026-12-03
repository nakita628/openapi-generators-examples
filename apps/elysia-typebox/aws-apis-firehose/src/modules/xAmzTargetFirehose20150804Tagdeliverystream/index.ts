import { Elysia } from 'elysia'
import {
  DeliveryStreamNameSchema,
  InvalidArgumentExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagDeliveryStreamInputSchema,
  TagDeliveryStreamInputTagListSchema,
  TagDeliveryStreamOutputSchema,
  TagKeySchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetFirehose20150804TagdeliverystreamModel } from './model'

export const xAmzTargetFirehose20150804Tagdeliverystream = new Elysia()
  .model({
    DeliveryStreamName: DeliveryStreamNameSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagDeliveryStreamInput: TagDeliveryStreamInputSchema,
    TagDeliveryStreamInputTagList: TagDeliveryStreamInputTagListSchema,
    TagDeliveryStreamOutput: TagDeliveryStreamOutputSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=Firehose_20150804.TagDeliveryStream', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetFirehose20150804TagdeliverystreamModel.TagDeliveryStreamHeaders,
    body: 'TagDeliveryStreamInput',
    response: {
      200: 'TagDeliveryStreamOutput',
      480: 'ResourceNotFoundException',
      481: 'ResourceInUseException',
      482: 'InvalidArgumentException',
      483: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Adds or updates tags for the specified delivery stream. A tag is a key-value pair that you can define and assign to Amazon Web Services resources. If you specify a tag that already exists, the tag value is replaced with the value that you specify in the request. Tags are metadata. For example, you can add friendly names and descriptions or other types of information that can help you distinguish the delivery stream. For more information about tags, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html">Using Cost Allocation Tags</a> in the <i>Amazon Web Services Billing and Cost Management User Guide</i>. </p> <p>Each delivery stream can have up to 50 tags. </p> <p>This operation has a limit of five transactions per second per account. </p>',
      operationId: 'TagDeliveryStream',
    },
  })
