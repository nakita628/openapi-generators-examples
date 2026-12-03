import { Elysia } from 'elysia'
import {
  DeleteTagOptionInputSchema,
  DeleteTagOptionOutputSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagOptionIdSchema,
  TagOptionNotMigratedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceDeletetagoptionModel } from './model'

export const xAmzTargetAws242servicecatalogserviceDeletetagoption = new Elysia()
  .model({
    DeleteTagOptionInput: DeleteTagOptionInputSchema,
    DeleteTagOptionOutput: DeleteTagOptionOutputSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagOptionId: TagOptionIdSchema,
    TagOptionNotMigratedException: TagOptionNotMigratedExceptionSchema,
  })
  .post('/#X-Amz-Target=AWS242ServiceCatalogService.DeleteTagOption', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAws242servicecatalogserviceDeletetagoptionModel.DeleteTagOptionHeaders,
    body: 'DeleteTagOptionInput',
    response: {
      200: 'DeleteTagOptionOutput',
      480: 'TagOptionNotMigratedException',
      481: 'ResourceInUseException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified TagOption.</p> <p>You cannot delete a TagOption if it is associated with a product or portfolio.</p>',
      operationId: 'DeleteTagOption',
    },
  })
