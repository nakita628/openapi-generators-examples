import { Elysia } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  InvalidArnExceptionSchema,
  InvalidTagsExceptionSchema,
  ResourceArnSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagResourceInputSchema,
  TagResourceOutputSchema,
  TagValueSchema,
  TooManyTagsExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodepipeline20150709TagresourceModel } from './model'

export const xAmzTargetCodepipeline20150709Tagresource = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    InvalidArnException: InvalidArnExceptionSchema,
    InvalidTagsException: InvalidTagsExceptionSchema,
    ResourceArn: ResourceArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagResourceInput: TagResourceInputSchema,
    TagResourceOutput: TagResourceOutputSchema,
    TagValue: TagValueSchema,
    TooManyTagsException: TooManyTagsExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=CodePipeline_20150709.TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodepipeline20150709TagresourceModel.TagResourceHeaders,
    body: 'TagResourceInput',
    response: {
      200: 'TagResourceOutput',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'InvalidArnException',
      483: 'TooManyTagsException',
      484: 'InvalidTagsException',
      485: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description:
        'Adds to or modifies the tags of the given resource. Tags are metadata that can be used to manage a resource. ',
      operationId: 'TagResource',
    },
  })
