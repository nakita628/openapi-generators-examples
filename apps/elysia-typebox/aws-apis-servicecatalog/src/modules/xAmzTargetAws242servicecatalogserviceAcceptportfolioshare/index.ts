import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  AcceptPortfolioShareInputSchema,
  AcceptPortfolioShareOutputSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  LimitExceededExceptionSchema,
  PortfolioShareTypeSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceAcceptportfolioshareModel } from './model'

export const xAmzTargetAws242servicecatalogserviceAcceptportfolioshare = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    AcceptPortfolioShareInput: AcceptPortfolioShareInputSchema,
    AcceptPortfolioShareOutput: AcceptPortfolioShareOutputSchema,
    Id: IdSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    PortfolioShareType: PortfolioShareTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.AcceptPortfolioShare',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAws242servicecatalogserviceAcceptportfolioshareModel.AcceptPortfolioShareHeaders,
      body: 'AcceptPortfolioShareInput',
      response: {
        200: 'AcceptPortfolioShareOutput',
        480: 'InvalidParametersException',
        481: 'ResourceNotFoundException',
        482: 'LimitExceededException',
      },
      detail: {
        tags: [],
        description: 'Accepts an offer to share the specified portfolio.',
        operationId: 'AcceptPortfolioShare',
      },
    },
  )
