import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  ListPrincipalsForPortfolioInputSchema,
  ListPrincipalsForPortfolioOutputSchema,
  PageSizeSchema,
  PageTokenSchema,
  PrincipalSchema,
  PrincipalARNSchema,
  PrincipalTypeSchema,
  PrincipalsSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceListprincipalsforportfolioModel } from './model'

export const xAmzTargetAws242servicecatalogserviceListprincipalsforportfolio = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    Id: IdSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    ListPrincipalsForPortfolioInput: ListPrincipalsForPortfolioInputSchema,
    ListPrincipalsForPortfolioOutput: ListPrincipalsForPortfolioOutputSchema,
    PageSize: PageSizeSchema,
    PageToken: PageTokenSchema,
    Principal: PrincipalSchema,
    PrincipalARN: PrincipalARNSchema,
    PrincipalType: PrincipalTypeSchema,
    Principals: PrincipalsSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListPrincipalsForPortfolio',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAws242servicecatalogserviceListprincipalsforportfolioModel.ListPrincipalsForPortfolioQuery,
      headers:
        XAmzTargetAws242servicecatalogserviceListprincipalsforportfolioModel.ListPrincipalsForPortfolioHeaders,
      body: 'ListPrincipalsForPortfolioInput',
      response: {
        200: 'ListPrincipalsForPortfolioOutput',
        480: 'ResourceNotFoundException',
        481: 'InvalidParametersException',
      },
      detail: {
        tags: [],
        description:
          'Lists all <code>PrincipalARN</code>s and corresponding <code>PrincipalType</code>s associated with the specified portfolio.',
        operationId: 'ListPrincipalsForPortfolio',
      },
    },
  )
