import { Elysia } from 'elysia'
import {
  CustomAttributeSchema,
  CustomGroupSchema,
  ErrorSchema,
  ErrorsSchema,
  InstallmentSchema,
  LoyaltyPointsSchema,
  PriceSchema,
  ProductSchema,
  ProductAspectSchema,
  ProductDestinationSchema,
  ProductShippingSchema,
  ProductShippingDimensionSchema,
  ProductShippingWeightSchema,
  ProductStatusSchema,
  ProductStatusDataQualityIssueSchema,
  ProductStatusDestinationStatusSchema,
  ProductStatusItemLevelIssueSchema,
  ProductTaxSchema,
  ProductUnitPricingBaseMeasureSchema,
  ProductUnitPricingMeasureSchema,
  ProductstatusesCustomBatchRequestSchema,
  ProductstatusesCustomBatchRequestEntrySchema,
  ProductstatusesCustomBatchResponseSchema,
  ProductstatusesCustomBatchResponseEntrySchema,
  ProductstatusesListResponseSchema,
} from '../../components/schemas'
import { ProductstatusesModel } from './model'

export const productstatuses = new Elysia()
  .model({
    CustomAttribute: CustomAttributeSchema,
    CustomGroup: CustomGroupSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    Installment: InstallmentSchema,
    LoyaltyPoints: LoyaltyPointsSchema,
    Price: PriceSchema,
    Product: ProductSchema,
    ProductAspect: ProductAspectSchema,
    ProductDestination: ProductDestinationSchema,
    ProductShipping: ProductShippingSchema,
    ProductShippingDimension: ProductShippingDimensionSchema,
    ProductShippingWeight: ProductShippingWeightSchema,
    ProductStatus: ProductStatusSchema,
    ProductStatusDataQualityIssue: ProductStatusDataQualityIssueSchema,
    ProductStatusDestinationStatus: ProductStatusDestinationStatusSchema,
    ProductStatusItemLevelIssue: ProductStatusItemLevelIssueSchema,
    ProductTax: ProductTaxSchema,
    ProductUnitPricingBaseMeasure: ProductUnitPricingBaseMeasureSchema,
    ProductUnitPricingMeasure: ProductUnitPricingMeasureSchema,
    ProductstatusesCustomBatchRequest: ProductstatusesCustomBatchRequestSchema,
    ProductstatusesCustomBatchRequestEntry: ProductstatusesCustomBatchRequestEntrySchema,
    ProductstatusesCustomBatchResponse: ProductstatusesCustomBatchResponseSchema,
    ProductstatusesCustomBatchResponseEntry: ProductstatusesCustomBatchResponseEntrySchema,
    ProductstatusesListResponse: ProductstatusesListResponseSchema,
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
  .get('/:merchantId/productstatuses', ({ params, query }) => { throw new Error('Not implemented') }, {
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
  .get('/:merchantId/productstatuses/:productId', ({ params, query }) => { throw new Error('Not implemented') }, {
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
