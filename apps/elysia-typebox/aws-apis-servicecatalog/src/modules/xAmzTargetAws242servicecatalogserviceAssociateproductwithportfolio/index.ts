import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  AssociateProductWithPortfolioInputSchema,
  AssociateProductWithPortfolioOutputSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceAssociateproductwithportfolioModel } from './model'

export const xAmzTargetAws242servicecatalogserviceAssociateproductwithportfolio = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    AssociateProductWithPortfolioInput: AssociateProductWithPortfolioInputSchema,
    AssociateProductWithPortfolioOutput: AssociateProductWithPortfolioOutputSchema,
    Id: IdSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.AssociateProductWithPortfolio',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAws242servicecatalogserviceAssociateproductwithportfolioModel.AssociateProductWithPortfolioHeaders,
      body: 'AssociateProductWithPortfolioInput',
      response: {
        200: 'AssociateProductWithPortfolioOutput',
        480: 'InvalidParametersException',
        481: 'ResourceNotFoundException',
        482: 'LimitExceededException',
      },
      detail: {
        tags: [],
        description:
          '<p>Associates the specified product with the specified portfolio.</p> <p>A delegated admin is authorized to invoke this command.</p>',
        operationId: 'AssociateProductWithPortfolio',
      },
    },
  )
