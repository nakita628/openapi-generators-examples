import { Elysia } from 'elysia'
import {
  DuplicateResourceExceptionSchema,
  InvalidParametersExceptionSchema,
  OwnerSchema,
  ResourceNotFoundExceptionSchema,
  TagOptionActiveSchema,
  TagOptionDetailSchema,
  TagOptionIdSchema,
  TagOptionKeySchema,
  TagOptionNotMigratedExceptionSchema,
  TagOptionValueSchema,
  UpdateTagOptionInputSchema,
  UpdateTagOptionOutputSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceUpdatetagoptionModel } from './model'

export const xAmzTargetAws242servicecatalogserviceUpdatetagoption = new Elysia()
  .model({
    DuplicateResourceException: DuplicateResourceExceptionSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    Owner: OwnerSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagOptionActive: TagOptionActiveSchema,
    TagOptionDetail: TagOptionDetailSchema,
    TagOptionId: TagOptionIdSchema,
    TagOptionKey: TagOptionKeySchema,
    TagOptionNotMigratedException: TagOptionNotMigratedExceptionSchema,
    TagOptionValue: TagOptionValueSchema,
    UpdateTagOptionInput: UpdateTagOptionInputSchema,
    UpdateTagOptionOutput: UpdateTagOptionOutputSchema,
  })
  .post('/#X-Amz-Target=AWS242ServiceCatalogService.UpdateTagOption', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAws242servicecatalogserviceUpdatetagoptionModel.UpdateTagOptionHeaders,
    body: 'UpdateTagOptionInput',
    response: {
      200: 'UpdateTagOptionOutput',
      480: 'TagOptionNotMigratedException',
      481: 'ResourceNotFoundException',
      482: 'DuplicateResourceException',
      483: 'InvalidParametersException',
    },
    detail: {
      tags: [],
      description: 'Updates the specified TagOption.',
      operationId: 'UpdateTagOption',
    },
  })
