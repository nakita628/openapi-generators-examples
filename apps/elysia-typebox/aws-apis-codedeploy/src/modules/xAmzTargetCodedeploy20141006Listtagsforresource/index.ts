import { Elysia } from 'elysia'
import {
  ArnSchema,
  ArnNotSupportedExceptionSchema,
  InvalidArnExceptionSchema,
  KeySchema,
  ListTagsForResourceInputSchema,
  ListTagsForResourceOutputSchema,
  NextTokenSchema,
  ResourceArnRequiredExceptionSchema,
  TagSchema,
  TagListSchema,
  ValueSchema,
} from '../../components/schemas'
import { XAmzTargetCodedeploy20141006ListtagsforresourceModel } from './model'

export const xAmzTargetCodedeploy20141006Listtagsforresource = new Elysia()
  .model({
    Arn: ArnSchema,
    ArnNotSupportedException: ArnNotSupportedExceptionSchema,
    InvalidArnException: InvalidArnExceptionSchema,
    Key: KeySchema,
    ListTagsForResourceInput: ListTagsForResourceInputSchema,
    ListTagsForResourceOutput: ListTagsForResourceOutputSchema,
    NextToken: NextTokenSchema,
    ResourceArnRequiredException: ResourceArnRequiredExceptionSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    Value: ValueSchema,
  })
  .post('/#X-Amz-Target=CodeDeploy_20141006.ListTagsForResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodedeploy20141006ListtagsforresourceModel.ListTagsForResourceHeaders,
    body: 'ListTagsForResourceInput',
    response: {
      200: 'ListTagsForResourceOutput',
      480: 'ArnNotSupportedException',
      481: 'InvalidArnException',
      482: 'ResourceArnRequiredException',
    },
    detail: {
      tags: [],
      description:
        ' Returns a list of tags for the resource identified by a specified Amazon Resource Name (ARN). Tags are used to organize and categorize your CodeDeploy resources. ',
      operationId: 'ListTagsForResource',
    },
  })
