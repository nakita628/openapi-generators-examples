import { Elysia } from 'elysia'
import {
  AddTagsInputSchema,
  AddTagsOutputSchema,
  EntityIdSchema,
  InternalServerExceptionSchema,
  InvalidInputExceptionSchema,
  InvalidTagExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagLimitExceededExceptionSchema,
  TagListSchema,
  TagValueSchema,
  TaggableResourceTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonml20141212AddtagsModel } from './model'

export const xAmzTargetAmazonml20141212Addtags = new Elysia()
  .model({
    AddTagsInput: AddTagsInputSchema,
    AddTagsOutput: AddTagsOutputSchema,
    EntityId: EntityIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidTagException: InvalidTagExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagLimitExceededException: TagLimitExceededExceptionSchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    TaggableResourceType: TaggableResourceTypeSchema,
  })
  .post('/#X-Amz-Target=AmazonML_20141212.AddTags', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonml20141212AddtagsModel.AddTagsHeaders,
    body: 'AddTagsInput',
    response: {
      200: 'AddTagsOutput',
      480: 'InvalidInputException',
      481: 'InvalidTagException',
      482: 'TagLimitExceededException',
      483: 'ResourceNotFoundException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        "Adds one or more tags to an object, up to a limit of 10. Each tag consists of a key and an optional value. If you add a tag using a key that is already associated with the ML object, <code>AddTags</code> updates the tag's value.",
      operationId: 'AddTags',
    },
  })
