import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  DeletePortfolioInputSchema,
  DeletePortfolioOutputSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagOptionNotMigratedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceDeleteportfolioModel } from './model'

export const xAmzTargetAws242servicecatalogserviceDeleteportfolio = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    DeletePortfolioInput: DeletePortfolioInputSchema,
    DeletePortfolioOutput: DeletePortfolioOutputSchema,
    Id: IdSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagOptionNotMigratedException: TagOptionNotMigratedExceptionSchema,
  })
  .post('/#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolio', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAws242servicecatalogserviceDeleteportfolioModel.DeletePortfolioHeaders,
    body: 'DeletePortfolioInput',
    response: {
      200: 'DeletePortfolioOutput',
      480: 'ResourceNotFoundException',
      481: 'InvalidParametersException',
      482: 'ResourceInUseException',
      483: 'TagOptionNotMigratedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified portfolio.</p> <p>You cannot delete a portfolio if it was shared with you or if it has associated products, users, constraints, or shared accounts.</p> <p>A delegated admin is authorized to invoke this command.</p>',
      operationId: 'DeletePortfolio',
    },
  })
