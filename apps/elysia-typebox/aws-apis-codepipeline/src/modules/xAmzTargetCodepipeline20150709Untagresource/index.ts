import { Elysia } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  InvalidArnExceptionSchema,
  InvalidTagsExceptionSchema,
  ResourceArnSchema,
  ResourceNotFoundExceptionSchema,
  TagKeySchema,
  TagKeyListSchema,
  UntagResourceInputSchema,
  UntagResourceOutputSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodepipeline20150709UntagresourceModel } from './model'

export const xAmzTargetCodepipeline20150709Untagresource = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    InvalidArnException: InvalidArnExceptionSchema,
    InvalidTagsException: InvalidTagsExceptionSchema,
    ResourceArn: ResourceArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagKey: TagKeySchema,
    TagKeyList: TagKeyListSchema,
    UntagResourceInput: UntagResourceInputSchema,
    UntagResourceOutput: UntagResourceOutputSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=CodePipeline_20150709.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodepipeline20150709UntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceInput',
    response: {
      200: 'UntagResourceOutput',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'InvalidArnException',
      483: 'InvalidTagsException',
      484: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description: 'Removes tags from an Amazon Web Services resource.',
      operationId: 'UntagResource',
    },
  })
