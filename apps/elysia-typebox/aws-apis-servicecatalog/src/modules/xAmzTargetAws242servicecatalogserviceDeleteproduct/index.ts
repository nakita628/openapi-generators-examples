import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  DeleteProductInputSchema,
  DeleteProductOutputSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagOptionNotMigratedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceDeleteproductModel } from './model'

export const xAmzTargetAws242servicecatalogserviceDeleteproduct = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    DeleteProductInput: DeleteProductInputSchema,
    DeleteProductOutput: DeleteProductOutputSchema,
    Id: IdSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagOptionNotMigratedException: TagOptionNotMigratedExceptionSchema,
  })
  .post('/#X-Amz-Target=AWS242ServiceCatalogService.DeleteProduct', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAws242servicecatalogserviceDeleteproductModel.DeleteProductHeaders,
    body: 'DeleteProductInput',
    response: {
      200: 'DeleteProductOutput',
      480: 'ResourceNotFoundException',
      481: 'ResourceInUseException',
      482: 'InvalidParametersException',
      483: 'TagOptionNotMigratedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified product.</p> <p>You cannot delete a product if it was shared with you or is associated with a portfolio.</p> <p>A delegated admin is authorized to invoke this command.</p>',
      operationId: 'DeleteProduct',
    },
  })
