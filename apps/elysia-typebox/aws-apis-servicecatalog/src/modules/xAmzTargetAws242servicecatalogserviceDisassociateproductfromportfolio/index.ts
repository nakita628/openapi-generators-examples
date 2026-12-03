import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  DisassociateProductFromPortfolioInputSchema,
  DisassociateProductFromPortfolioOutputSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceDisassociateproductfromportfolioModel } from './model'

export const xAmzTargetAws242servicecatalogserviceDisassociateproductfromportfolio = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    DisassociateProductFromPortfolioInput: DisassociateProductFromPortfolioInputSchema,
    DisassociateProductFromPortfolioOutput: DisassociateProductFromPortfolioOutputSchema,
    Id: IdSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DisassociateProductFromPortfolio',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAws242servicecatalogserviceDisassociateproductfromportfolioModel.DisassociateProductFromPortfolioHeaders,
      body: 'DisassociateProductFromPortfolioInput',
      response: {
        200: 'DisassociateProductFromPortfolioOutput',
        480: 'ResourceNotFoundException',
        481: 'ResourceInUseException',
        482: 'InvalidParametersException',
      },
      detail: {
        tags: [],
        description:
          '<p>Disassociates the specified product from the specified portfolio. </p> <p>A delegated admin is authorized to invoke this command.</p>',
        operationId: 'DisassociateProductFromPortfolio',
      },
    },
  )
