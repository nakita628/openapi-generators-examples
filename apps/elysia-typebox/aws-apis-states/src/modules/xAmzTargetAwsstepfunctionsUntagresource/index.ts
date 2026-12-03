import { Elysia } from 'elysia'
import {
  ArnSchema,
  InvalidArnSchema,
  ResourceNotFoundSchema,
  TagKeySchema,
  TagKeyListSchema,
  UntagResourceInputSchema,
  UntagResourceOutputSchema,
} from '../../components/schemas'
import { XAmzTargetAwsstepfunctionsUntagresourceModel } from './model'

export const xAmzTargetAwsstepfunctionsUntagresource = new Elysia()
  .model({
    Arn: ArnSchema,
    InvalidArn: InvalidArnSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    TagKey: TagKeySchema,
    TagKeyList: TagKeyListSchema,
    UntagResourceInput: UntagResourceInputSchema,
    UntagResourceOutput: UntagResourceOutputSchema,
  })
  .post('/#X-Amz-Target=AWSStepFunctions.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsstepfunctionsUntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceInput',
    response: { 200: 'UntagResourceOutput', 480: 'InvalidArn', 481: 'ResourceNotFound' },
    detail: {
      tags: [],
      description: 'Remove a tag from a Step Functions resource',
      operationId: 'UntagResource',
    },
  })
