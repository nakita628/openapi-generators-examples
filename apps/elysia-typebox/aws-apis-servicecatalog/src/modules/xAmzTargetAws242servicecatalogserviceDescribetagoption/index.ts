import { Elysia } from 'elysia'
import {
  DescribeTagOptionInputSchema,
  DescribeTagOptionOutputSchema,
  OwnerSchema,
  ResourceNotFoundExceptionSchema,
  TagOptionActiveSchema,
  TagOptionDetailSchema,
  TagOptionIdSchema,
  TagOptionKeySchema,
  TagOptionNotMigratedExceptionSchema,
  TagOptionValueSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceDescribetagoptionModel } from './model'

export const xAmzTargetAws242servicecatalogserviceDescribetagoption = new Elysia()
  .model({
    DescribeTagOptionInput: DescribeTagOptionInputSchema,
    DescribeTagOptionOutput: DescribeTagOptionOutputSchema,
    Owner: OwnerSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagOptionActive: TagOptionActiveSchema,
    TagOptionDetail: TagOptionDetailSchema,
    TagOptionId: TagOptionIdSchema,
    TagOptionKey: TagOptionKeySchema,
    TagOptionNotMigratedException: TagOptionNotMigratedExceptionSchema,
    TagOptionValue: TagOptionValueSchema,
  })
  .post('/#X-Amz-Target=AWS242ServiceCatalogService.DescribeTagOption', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAws242servicecatalogserviceDescribetagoptionModel.DescribeTagOptionHeaders,
    body: 'DescribeTagOptionInput',
    response: {
      200: 'DescribeTagOptionOutput',
      480: 'TagOptionNotMigratedException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Gets information about the specified TagOption.',
      operationId: 'DescribeTagOption',
    },
  })
