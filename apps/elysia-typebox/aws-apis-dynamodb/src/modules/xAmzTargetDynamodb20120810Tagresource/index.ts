import { Elysia, t } from 'elysia'
import {
  InternalServerErrorSchema,
  LimitExceededExceptionSchema,
  ResourceArnStringSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeyStringSchema,
  TagListSchema,
  TagResourceInputSchema,
  TagValueStringSchema,
} from '../../components/schemas'
import { XAmzTargetDynamodb20120810TagresourceModel } from './model'

export const xAmzTargetDynamodb20120810Tagresource = new Elysia()
  .model({
    InternalServerError: InternalServerErrorSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceArnString: ResourceArnStringSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKeyString: TagKeyStringSchema,
    TagList: TagListSchema,
    TagResourceInput: TagResourceInputSchema,
    TagValueString: TagValueStringSchema,
  })
  .post('/#X-Amz-Target=DynamoDB_20120810.TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDynamodb20120810TagresourceModel.TagResourceHeaders,
    body: 'TagResourceInput',
    response: {
      200: t.Void(),
      480: 'LimitExceededException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerError',
      483: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description:
        '<p>Associate a set of tags with an Amazon DynamoDB resource. You can then activate these user-defined tags so that they appear on the Billing and Cost Management console for cost allocation tracking. You can call TagResource up to five times per second, per account. </p> <p>For an overview on tagging DynamoDB resources, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Tagging.html">Tagging for DynamoDB</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
      operationId: 'TagResource',
    },
  })
