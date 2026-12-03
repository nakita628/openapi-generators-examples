import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  CreationTimeSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  ListPortfoliosInputSchema,
  ListPortfoliosOutputSchema,
  PageSizeMax100Schema,
  PageTokenSchema,
  PortfolioDescriptionSchema,
  PortfolioDetailSchema,
  PortfolioDetailsSchema,
  PortfolioDisplayNameSchema,
  ProviderNameSchema,
  ResourceARNSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceListportfoliosModel } from './model'

export const xAmzTargetAws242servicecatalogserviceListportfolios = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    CreationTime: CreationTimeSchema,
    Id: IdSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    ListPortfoliosInput: ListPortfoliosInputSchema,
    ListPortfoliosOutput: ListPortfoliosOutputSchema,
    PageSizeMax100: PageSizeMax100Schema,
    PageToken: PageTokenSchema,
    PortfolioDescription: PortfolioDescriptionSchema,
    PortfolioDetail: PortfolioDetailSchema,
    PortfolioDetails: PortfolioDetailsSchema,
    PortfolioDisplayName: PortfolioDisplayNameSchema,
    ProviderName: ProviderNameSchema,
    ResourceARN: ResourceARNSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolios',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAws242servicecatalogserviceListportfoliosModel.ListPortfoliosQuery,
      headers: XAmzTargetAws242servicecatalogserviceListportfoliosModel.ListPortfoliosHeaders,
      body: 'ListPortfoliosInput',
      response: { 200: 'ListPortfoliosOutput', 480: 'InvalidParametersException' },
      detail: {
        tags: [],
        description: 'Lists all portfolios in the catalog.',
        operationId: 'ListPortfolios',
      },
    },
  )
