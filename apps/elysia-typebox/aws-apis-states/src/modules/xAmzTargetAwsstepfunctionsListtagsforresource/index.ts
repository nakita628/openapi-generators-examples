import { Elysia } from 'elysia'
import {
  ArnSchema,
  InvalidArnSchema,
  ListTagsForResourceInputSchema,
  ListTagsForResourceOutputSchema,
  ResourceNotFoundSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetAwsstepfunctionsListtagsforresourceModel } from './model'

export const xAmzTargetAwsstepfunctionsListtagsforresource = new Elysia()
  .model({
    Arn: ArnSchema,
    InvalidArn: InvalidArnSchema,
    ListTagsForResourceInput: ListTagsForResourceInputSchema,
    ListTagsForResourceOutput: ListTagsForResourceOutputSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=AWSStepFunctions.ListTagsForResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsstepfunctionsListtagsforresourceModel.ListTagsForResourceHeaders,
    body: 'ListTagsForResourceInput',
    response: { 200: 'ListTagsForResourceOutput', 480: 'InvalidArn', 481: 'ResourceNotFound' },
    detail: {
      tags: [],
      description:
        '<p>List tags for a given resource.</p> <p>Tags may only contain Unicode letters, digits, white space, or these symbols: <code>_ . : / = + - @</code>.</p>',
      operationId: 'ListTagsForResource',
    },
  })
