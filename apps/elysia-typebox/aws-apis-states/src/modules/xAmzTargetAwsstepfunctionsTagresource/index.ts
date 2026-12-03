import { Elysia } from 'elysia'
import {
  ArnSchema,
  InvalidArnSchema,
  ResourceNotFoundSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagResourceInputSchema,
  TagResourceOutputSchema,
  TagValueSchema,
  TooManyTagsSchema,
} from '../../components/schemas'
import { XAmzTargetAwsstepfunctionsTagresourceModel } from './model'

export const xAmzTargetAwsstepfunctionsTagresource = new Elysia()
  .model({
    Arn: ArnSchema,
    InvalidArn: InvalidArnSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagResourceInput: TagResourceInputSchema,
    TagResourceOutput: TagResourceOutputSchema,
    TagValue: TagValueSchema,
    TooManyTags: TooManyTagsSchema,
  })
  .post('/#X-Amz-Target=AWSStepFunctions.TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsstepfunctionsTagresourceModel.TagResourceHeaders,
    body: 'TagResourceInput',
    response: {
      200: 'TagResourceOutput',
      480: 'InvalidArn',
      481: 'ResourceNotFound',
      482: 'TooManyTags',
    },
    detail: {
      tags: [],
      description:
        '<p>Add a tag to a Step Functions resource.</p> <p>An array of key-value pairs. For more information, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html">Using Cost Allocation Tags</a> in the <i>Amazon Web Services Billing and Cost Management User Guide</i>, and <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_iam-tags.html">Controlling Access Using IAM Tags</a>.</p> <p>Tags may only contain Unicode letters, digits, white space, or these symbols: <code>_ . : / = + - @</code>.</p>',
      operationId: 'TagResource',
    },
  })
