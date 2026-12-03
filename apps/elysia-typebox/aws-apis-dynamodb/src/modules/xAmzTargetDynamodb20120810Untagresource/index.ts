import { Elysia, t } from 'elysia'
import {
  InternalServerErrorSchema,
  LimitExceededExceptionSchema,
  ResourceArnStringSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagKeyListSchema,
  TagKeyStringSchema,
  UntagResourceInputSchema,
} from '../../components/schemas'
import { XAmzTargetDynamodb20120810UntagresourceModel } from './model'

export const xAmzTargetDynamodb20120810Untagresource = new Elysia()
  .model({
    InternalServerError: InternalServerErrorSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceArnString: ResourceArnStringSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagKeyList: TagKeyListSchema,
    TagKeyString: TagKeyStringSchema,
    UntagResourceInput: UntagResourceInputSchema,
  })
  .post('/#X-Amz-Target=DynamoDB_20120810.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDynamodb20120810UntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceInput',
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
        '<p>Removes the association of tags from an Amazon DynamoDB resource. You can call <code>UntagResource</code> up to five times per second, per account. </p> <p>For an overview on tagging DynamoDB resources, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Tagging.html">Tagging for DynamoDB</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
      operationId: 'UntagResource',
    },
  })
