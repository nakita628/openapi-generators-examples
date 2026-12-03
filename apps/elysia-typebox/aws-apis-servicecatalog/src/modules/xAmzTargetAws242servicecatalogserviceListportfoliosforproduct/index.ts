import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  CreationTimeSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  ListPortfoliosForProductInputSchema,
  ListPortfoliosForProductOutputSchema,
  PageSizeMax100Schema,
  PageTokenSchema,
  PortfolioDescriptionSchema,
  PortfolioDetailSchema,
  PortfolioDetailsSchema,
  PortfolioDisplayNameSchema,
  ProviderNameSchema,
  ResourceARNSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceListportfoliosforproductModel } from './model'

export const xAmzTargetAws242servicecatalogserviceListportfoliosforproduct = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    CreationTime: CreationTimeSchema,
    Id: IdSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    ListPortfoliosForProductInput: ListPortfoliosForProductInputSchema,
    ListPortfoliosForProductOutput: ListPortfoliosForProductOutputSchema,
    PageSizeMax100: PageSizeMax100Schema,
    PageToken: PageTokenSchema,
    PortfolioDescription: PortfolioDescriptionSchema,
    PortfolioDetail: PortfolioDetailSchema,
    PortfolioDetails: PortfolioDetailsSchema,
    PortfolioDisplayName: PortfolioDisplayNameSchema,
    ProviderName: ProviderNameSchema,
    ResourceARN: ResourceARNSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListPortfoliosForProduct',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAws242servicecatalogserviceListportfoliosforproductModel.ListPortfoliosForProductQuery,
      headers:
        XAmzTargetAws242servicecatalogserviceListportfoliosforproductModel.ListPortfoliosForProductHeaders,
      body: 'ListPortfoliosForProductInput',
      response: {
        200: 'ListPortfoliosForProductOutput',
        480: 'InvalidParametersException',
        481: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description: 'Lists all portfolios that the specified product is associated with.',
        operationId: 'ListPortfoliosForProduct',
      },
    },
  )
