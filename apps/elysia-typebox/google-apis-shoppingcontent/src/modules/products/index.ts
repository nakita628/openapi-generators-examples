import { Elysia, t } from 'elysia'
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
  ProductTaxSchema,
  ProductUnitPricingBaseMeasureSchema,
  ProductUnitPricingMeasureSchema,
  ProductsCustomBatchRequestSchema,
  ProductsCustomBatchRequestEntrySchema,
  ProductsCustomBatchResponseSchema,
  ProductsCustomBatchResponseEntrySchema,
  ProductsListResponseSchema,
} from '../../components/schemas'
import { ProductsModel } from './model'

export const products = new Elysia()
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
    ProductTax: ProductTaxSchema,
    ProductUnitPricingBaseMeasure: ProductUnitPricingBaseMeasureSchema,
    ProductUnitPricingMeasure: ProductUnitPricingMeasureSchema,
    ProductsCustomBatchRequest: ProductsCustomBatchRequestSchema,
    ProductsCustomBatchRequestEntry: ProductsCustomBatchRequestEntrySchema,
    ProductsCustomBatchResponse: ProductsCustomBatchResponseSchema,
    ProductsCustomBatchResponseEntry: ProductsCustomBatchResponseEntrySchema,
    ProductsListResponse: ProductsListResponseSchema,
  })
  .post('/products/batch', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ProductsModel.contentProductsCustombatchQuery,
    body: 'ProductsCustomBatchRequest',
    response: { 200: 'ProductsCustomBatchResponse' },
    detail: {
      tags: ['products'],
      description: 'Retrieves, inserts, and deletes multiple products in a single request.',
      operationId: 'content.products.custombatch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:merchantId/products', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProductsModel.contentProductsListParams,
    query: ProductsModel.contentProductsListQuery,
    response: { 200: 'ProductsListResponse' },
    detail: {
      tags: ['products'],
      description:
        'Lists the products in your Merchant Center account. The response might contain fewer items than specified by maxResults. Rely on nextPageToken to determine if there are more items to be requested.',
      operationId: 'content.products.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:merchantId/products', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProductsModel.contentProductsInsertParams,
    query: ProductsModel.contentProductsInsertQuery,
    body: 'Product',
    response: { 200: 'Product' },
    detail: {
      tags: ['products'],
      description:
        'Uploads a product to your Merchant Center account. If an item with the same channel, contentLanguage, offerId, and targetCountry already exists, this method updates that entry.',
      operationId: 'content.products.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:merchantId/products/:productId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProductsModel.contentProductsGetParams,
    query: ProductsModel.contentProductsGetQuery,
    response: { 200: 'Product' },
    detail: {
      tags: ['products'],
      description: 'Retrieves a product from your Merchant Center account.',
      operationId: 'content.products.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .delete('/:merchantId/products/:productId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProductsModel.contentProductsDeleteParams,
    query: ProductsModel.contentProductsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['products'],
      description: 'Deletes a product from your Merchant Center account.',
      operationId: 'content.products.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
