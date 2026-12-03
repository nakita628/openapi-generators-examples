import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  CreationTimeSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  ListAcceptedPortfolioSharesInputSchema,
  ListAcceptedPortfolioSharesOutputSchema,
  OperationNotSupportedExceptionSchema,
  PageSizeMax100Schema,
  PageTokenSchema,
  PortfolioDescriptionSchema,
  PortfolioDetailSchema,
  PortfolioDetailsSchema,
  PortfolioDisplayNameSchema,
  PortfolioShareTypeSchema,
  ProviderNameSchema,
  ResourceARNSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceListacceptedportfoliosharesModel } from './model'

export const xAmzTargetAws242servicecatalogserviceListacceptedportfolioshares = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    CreationTime: CreationTimeSchema,
    Id: IdSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    ListAcceptedPortfolioSharesInput: ListAcceptedPortfolioSharesInputSchema,
    ListAcceptedPortfolioSharesOutput: ListAcceptedPortfolioSharesOutputSchema,
    OperationNotSupportedException: OperationNotSupportedExceptionSchema,
    PageSizeMax100: PageSizeMax100Schema,
    PageToken: PageTokenSchema,
    PortfolioDescription: PortfolioDescriptionSchema,
    PortfolioDetail: PortfolioDetailSchema,
    PortfolioDetails: PortfolioDetailsSchema,
    PortfolioDisplayName: PortfolioDisplayNameSchema,
    PortfolioShareType: PortfolioShareTypeSchema,
    ProviderName: ProviderNameSchema,
    ResourceARN: ResourceARNSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListAcceptedPortfolioShares',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAws242servicecatalogserviceListacceptedportfoliosharesModel.ListAcceptedPortfolioSharesQuery,
      headers:
        XAmzTargetAws242servicecatalogserviceListacceptedportfoliosharesModel.ListAcceptedPortfolioSharesHeaders,
      body: 'ListAcceptedPortfolioSharesInput',
      response: {
        200: 'ListAcceptedPortfolioSharesOutput',
        480: 'InvalidParametersException',
        481: 'OperationNotSupportedException',
      },
      detail: {
        tags: [],
        description:
          'Lists all imported portfolios for which account-to-account shares were accepted by this account. By specifying the <code>PortfolioShareType</code>, you can list portfolios for which organizational shares were accepted by this account.',
        operationId: 'ListAcceptedPortfolioShares',
      },
    },
  )
