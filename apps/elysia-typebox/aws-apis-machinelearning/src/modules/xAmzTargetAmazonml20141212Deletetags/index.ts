import { Elysia } from 'elysia'
import {
  DeleteTagsInputSchema,
  DeleteTagsOutputSchema,
  EntityIdSchema,
  InternalServerExceptionSchema,
  InvalidInputExceptionSchema,
  InvalidTagExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagKeySchema,
  TagKeyListSchema,
  TaggableResourceTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonml20141212DeletetagsModel } from './model'

export const xAmzTargetAmazonml20141212Deletetags = new Elysia()
  .model({
    DeleteTagsInput: DeleteTagsInputSchema,
    DeleteTagsOutput: DeleteTagsOutputSchema,
    EntityId: EntityIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidTagException: InvalidTagExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagKey: TagKeySchema,
    TagKeyList: TagKeyListSchema,
    TaggableResourceType: TaggableResourceTypeSchema,
  })
  .post('/#X-Amz-Target=AmazonML_20141212.DeleteTags', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonml20141212DeletetagsModel.DeleteTagsHeaders,
    body: 'DeleteTagsInput',
    response: {
      200: 'DeleteTagsOutput',
      480: 'InvalidInputException',
      481: 'InvalidTagException',
      482: 'ResourceNotFoundException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        "<p>Deletes the specified tags associated with an ML object. After this operation is complete, you can't recover deleted tags.</p> <p>If you specify a tag that doesn't exist, Amazon ML ignores it.</p>",
      operationId: 'DeleteTags',
    },
  })
