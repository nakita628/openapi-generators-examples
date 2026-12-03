import { Elysia } from 'elysia'
import {
  CreateTagOptionInputSchema,
  CreateTagOptionOutputSchema,
  DuplicateResourceExceptionSchema,
  LimitExceededExceptionSchema,
  OwnerSchema,
  TagOptionActiveSchema,
  TagOptionDetailSchema,
  TagOptionIdSchema,
  TagOptionKeySchema,
  TagOptionNotMigratedExceptionSchema,
  TagOptionValueSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceCreatetagoptionModel } from './model'

export const xAmzTargetAws242servicecatalogserviceCreatetagoption = new Elysia()
  .model({
    CreateTagOptionInput: CreateTagOptionInputSchema,
    CreateTagOptionOutput: CreateTagOptionOutputSchema,
    DuplicateResourceException: DuplicateResourceExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Owner: OwnerSchema,
    TagOptionActive: TagOptionActiveSchema,
    TagOptionDetail: TagOptionDetailSchema,
    TagOptionId: TagOptionIdSchema,
    TagOptionKey: TagOptionKeySchema,
    TagOptionNotMigratedException: TagOptionNotMigratedExceptionSchema,
    TagOptionValue: TagOptionValueSchema,
  })
  .post('/#X-Amz-Target=AWS242ServiceCatalogService.CreateTagOption', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAws242servicecatalogserviceCreatetagoptionModel.CreateTagOptionHeaders,
    body: 'CreateTagOptionInput',
    response: {
      200: 'CreateTagOptionOutput',
      480: 'TagOptionNotMigratedException',
      481: 'DuplicateResourceException',
      482: 'LimitExceededException',
    },
    detail: { tags: [], description: 'Creates a TagOption.', operationId: 'CreateTagOption' },
  })
