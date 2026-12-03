import { Elysia, t } from 'elysia'
import {
  CustomAttributeSchema,
  ErrorSchema,
  ErrorsSchema,
  InstallmentSchema,
  LocalInventorySchema,
  LoyaltyPointsSchema,
  PriceSchema,
  ProductSchema,
  ProductDimensionSchema,
  ProductProductDetailSchema,
  ProductShippingSchema,
  ProductShippingDimensionSchema,
  ProductShippingWeightSchema,
  ProductSubscriptionCostSchema,
  ProductTaxSchema,
  ProductUnitPricingBaseMeasureSchema,
  ProductUnitPricingMeasureSchema,
  ProductWeightSchema,
  ProductsCustomBatchRequestSchema,
  ProductsCustomBatchRequestEntrySchema,
  ProductsCustomBatchResponseSchema,
  ProductsCustomBatchResponseEntrySchema,
  ProductsListResponseSchema,
  RegionalInventorySchema,
} from '../../components/schemas'
import { ProductsModel } from './model'

export const products = new Elysia()
  .model({
    CustomAttribute: CustomAttributeSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    Installment: InstallmentSchema,
    LocalInventory: LocalInventorySchema,
    LoyaltyPoints: LoyaltyPointsSchema,
    Price: PriceSchema,
    Product: ProductSchema,
    ProductDimension: ProductDimensionSchema,
    ProductProductDetail: ProductProductDetailSchema,
    ProductShipping: ProductShippingSchema,
    ProductShippingDimension: ProductShippingDimensionSchema,
    ProductShippingWeight: ProductShippingWeightSchema,
    ProductSubscriptionCost: ProductSubscriptionCostSchema,
    ProductTax: ProductTaxSchema,
    ProductUnitPricingBaseMeasure: ProductUnitPricingBaseMeasureSchema,
    ProductUnitPricingMeasure: ProductUnitPricingMeasureSchema,
    ProductWeight: ProductWeightSchema,
    ProductsCustomBatchRequest: ProductsCustomBatchRequestSchema,
    ProductsCustomBatchRequestEntry: ProductsCustomBatchRequestEntrySchema,
    ProductsCustomBatchResponse: ProductsCustomBatchResponseSchema,
    ProductsCustomBatchResponseEntry: ProductsCustomBatchResponseEntrySchema,
    ProductsListResponse: ProductsListResponseSchema,
    RegionalInventory: RegionalInventorySchema,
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
  .get('/:cssGroupId/products', ({ params, query }) => { throw new Error('Not implemented') }, {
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
  .post('/:cssGroupId/products', ({ params, query, body }) => { throw new Error('Not implemented') }, {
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
  .get('/:cssGroupId/products/:productId', ({ params, query }) => { throw new Error('Not implemented') }, {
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
  .delete('/:cssGroupId/products/:productId', ({ params, query }) => { throw new Error('Not implemented') }, {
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
  .patch('/:cssGroupId/products/:productId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProductsModel.contentProductsUpdateParams,
    query: ProductsModel.contentProductsUpdateQuery,
    body: 'Product',
    response: { 200: 'Product' },
    detail: {
      tags: ['products'],
      description:
        'Updates an existing product in your Merchant Center account. Only updates attributes provided in the request.',
      operationId: 'content.products.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:cssGroupId/products/:productId/localinventory', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProductsModel.contentLocalinventoryInsertParams,
    query: ProductsModel.contentLocalinventoryInsertQuery,
    body: 'LocalInventory',
    response: { 200: 'LocalInventory' },
    detail: {
      tags: ['localinventory'],
      description: 'Updates the local inventory of a product in your Merchant Center account.',
      operationId: 'content.localinventory.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:cssGroupId/products/:productId/regionalinventory', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProductsModel.contentRegionalinventoryInsertParams,
    query: ProductsModel.contentRegionalinventoryInsertQuery,
    body: 'RegionalInventory',
    response: { 200: 'RegionalInventory' },
    detail: {
      tags: ['regionalinventory'],
      description:
        'Updates the regional inventory of a product in your Merchant Center account. If a regional inventory with the same region ID already exists, this method updates that entry.',
      operationId: 'content.regionalinventory.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
