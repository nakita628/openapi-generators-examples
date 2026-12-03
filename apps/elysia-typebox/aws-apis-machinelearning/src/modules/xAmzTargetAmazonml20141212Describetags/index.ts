import { Elysia } from 'elysia'
import {
  DescribeTagsInputSchema,
  DescribeTagsOutputSchema,
  EntityIdSchema,
  InternalServerExceptionSchema,
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  TaggableResourceTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonml20141212DescribetagsModel } from './model'

export const xAmzTargetAmazonml20141212Describetags = new Elysia()
  .model({
    DescribeTagsInput: DescribeTagsInputSchema,
    DescribeTagsOutput: DescribeTagsOutputSchema,
    EntityId: EntityIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    TaggableResourceType: TaggableResourceTypeSchema,
  })
  .post('/#X-Amz-Target=AmazonML_20141212.DescribeTags', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonml20141212DescribetagsModel.DescribeTagsHeaders,
    body: 'DescribeTagsInput',
    response: {
      200: 'DescribeTagsOutput',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Describes one or more of the tags for your Amazon ML object.',
      operationId: 'DescribeTags',
    },
  })
