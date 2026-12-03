import { Elysia } from 'elysia'
import {
  A2CDateTimeSchema,
  ImageSchema,
  ProductSchema,
  ProductAdvancedPriceSchema,
  ProductGroupItemSchema,
  ProductGroupPriceSchema,
  ProductInventorySchema,
  ProductOptionSchema,
  ProductOptionItemSchema,
  ProductTierPriceSchema,
  SpecialPriceSchema,
} from '../../components/schemas'
import { ProductInfoJsonModel } from './model'

export const productInfoJson = new Elysia()
  .model({
    A2CDateTime: A2CDateTimeSchema,
    Image: ImageSchema,
    Product: ProductSchema,
    ProductAdvancedPrice: ProductAdvancedPriceSchema,
    ProductGroupItem: ProductGroupItemSchema,
    ProductGroupPrice: ProductGroupPriceSchema,
    ProductInventory: ProductInventorySchema,
    ProductOption: ProductOptionSchema,
    ProductOptionItem: ProductOptionItemSchema,
    ProductTierPrice: ProductTierPriceSchema,
    SpecialPrice: SpecialPriceSchema,
  })
  .get('/product.info.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProductInfoJsonModel.ProductInfoQuery,
    response: { 200: ProductInfoJsonModel.ProductInfoResponse200 },
    detail: {
      tags: ['product'],
      description: 'Get product info about product ID *** or specify other product ID.',
      operationId: 'ProductInfo',
      security: [{ api_key: [], store_key: [] }],
    },
  })
