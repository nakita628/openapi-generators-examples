import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  IdSchema,
  PortfolioShareTypeSchema,
  RejectPortfolioShareInputSchema,
  RejectPortfolioShareOutputSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceRejectportfolioshareModel } from './model'

export const xAmzTargetAws242servicecatalogserviceRejectportfolioshare = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    Id: IdSchema,
    PortfolioShareType: PortfolioShareTypeSchema,
    RejectPortfolioShareInput: RejectPortfolioShareInputSchema,
    RejectPortfolioShareOutput: RejectPortfolioShareOutputSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.RejectPortfolioShare',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAws242servicecatalogserviceRejectportfolioshareModel.RejectPortfolioShareHeaders,
      body: 'RejectPortfolioShareInput',
      response: { 200: 'RejectPortfolioShareOutput', 480: 'ResourceNotFoundException' },
      detail: {
        tags: [],
        description: 'Rejects an offer to share the specified portfolio.',
        operationId: 'RejectPortfolioShare',
      },
    },
  )
