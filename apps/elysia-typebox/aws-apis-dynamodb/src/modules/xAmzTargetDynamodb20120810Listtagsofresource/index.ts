import { Elysia } from 'elysia'
import {
  InternalServerErrorSchema,
  ListTagsOfResourceInputSchema,
  ListTagsOfResourceOutputSchema,
  NextTokenStringSchema,
  ResourceArnStringSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeyStringSchema,
  TagListSchema,
  TagValueStringSchema,
} from '../../components/schemas'
import { XAmzTargetDynamodb20120810ListtagsofresourceModel } from './model'

export const xAmzTargetDynamodb20120810Listtagsofresource = new Elysia()
  .model({
    InternalServerError: InternalServerErrorSchema,
    ListTagsOfResourceInput: ListTagsOfResourceInputSchema,
    ListTagsOfResourceOutput: ListTagsOfResourceOutputSchema,
    NextTokenString: NextTokenStringSchema,
    ResourceArnString: ResourceArnStringSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKeyString: TagKeyStringSchema,
    TagList: TagListSchema,
    TagValueString: TagValueStringSchema,
  })
  .post('/#X-Amz-Target=DynamoDB_20120810.ListTagsOfResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDynamodb20120810ListtagsofresourceModel.ListTagsOfResourceHeaders,
    body: 'ListTagsOfResourceInput',
    response: {
      200: 'ListTagsOfResourceOutput',
      480: 'ResourceNotFoundException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        '<p>List all tags on an Amazon DynamoDB resource. You can call ListTagsOfResource up to 10 times per second, per account.</p> <p>For an overview on tagging DynamoDB resources, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Tagging.html">Tagging for DynamoDB</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
      operationId: 'ListTagsOfResource',
    },
  })
