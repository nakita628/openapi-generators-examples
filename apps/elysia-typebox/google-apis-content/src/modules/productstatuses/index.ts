import { Elysia } from 'elysia'
import {
  DateSchema,
  ErrorSchema,
  ErrorsSchema,
  InapplicabilityDetailsSchema,
  ListRepricingProductReportsResponseSchema,
  PriceAmountSchema,
  ProductStatusSchema,
  ProductStatusDestinationStatusSchema,
  ProductStatusItemLevelIssueSchema,
  ProductstatusesCustomBatchRequestSchema,
  ProductstatusesCustomBatchRequestEntrySchema,
  ProductstatusesCustomBatchResponseSchema,
  ProductstatusesCustomBatchResponseEntrySchema,
  ProductstatusesListResponseSchema,
  RepricingProductReportSchema,
  RepricingProductReportBuyboxWinningProductStatsSchema,
} from '../../components/schemas'
import { ProductstatusesModel } from './model'

export const productstatuses = new Elysia()
  .model({
    Date: DateSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    InapplicabilityDetails: InapplicabilityDetailsSchema,
    ListRepricingProductReportsResponse: ListRepricingProductReportsResponseSchema,
    PriceAmount: PriceAmountSchema,
    ProductStatus: ProductStatusSchema,
    ProductStatusDestinationStatus: ProductStatusDestinationStatusSchema,
    ProductStatusItemLevelIssue: ProductStatusItemLevelIssueSchema,
    ProductstatusesCustomBatchRequest: ProductstatusesCustomBatchRequestSchema,
    ProductstatusesCustomBatchRequestEntry: ProductstatusesCustomBatchRequestEntrySchema,
    ProductstatusesCustomBatchResponse: ProductstatusesCustomBatchResponseSchema,
    ProductstatusesCustomBatchResponseEntry: ProductstatusesCustomBatchResponseEntrySchema,
    ProductstatusesListResponse: ProductstatusesListResponseSchema,
    RepricingProductReport: RepricingProductReportSchema,
    RepricingProductReportBuyboxWinningProductStats:
      RepricingProductReportBuyboxWinningProductStatsSchema,
  })
  .post('/productstatuses/batch', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ProductstatusesModel.contentProductstatusesCustombatchQuery,
    body: 'ProductstatusesCustomBatchRequest',
    response: { 200: 'ProductstatusesCustomBatchResponse' },
    detail: {
      tags: ['productstatuses'],
      description: 'Gets the statuses of multiple products in a single request.',
      operationId: 'content.productstatuses.custombatch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:cssGroupId/productstatuses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProductstatusesModel.contentProductstatusesListParams,
    query: ProductstatusesModel.contentProductstatusesListQuery,
    response: { 200: 'ProductstatusesListResponse' },
    detail: {
      tags: ['productstatuses'],
      description: 'Lists the statuses of the products in your Merchant Center account.',
      operationId: 'content.productstatuses.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:cssGroupId/productstatuses/:productId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProductstatusesModel.contentProductstatusesGetParams,
    query: ProductstatusesModel.contentProductstatusesGetQuery,
    response: { 200: 'ProductStatus' },
    detail: {
      tags: ['productstatuses'],
      description: 'Gets the status of a product from your Merchant Center account.',
      operationId: 'content.productstatuses.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:cssGroupId/productstatuses/:productId/repricingreports', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProductstatusesModel.contentProductstatusesRepricingreportsListParams,
    query: ProductstatusesModel.contentProductstatusesRepricingreportsListQuery,
    response: { 200: 'ListRepricingProductReportsResponse' },
    detail: {
      tags: ['productstatuses'],
      description: 'Lists the metrics report for a given Repricing product.',
      operationId: 'content.productstatuses.repricingreports.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
