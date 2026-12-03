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
import { ProductVariantInfoJsonModel } from './model'

export const productVariantInfoJson = new Elysia()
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
  .get('/product.variant.info.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProductVariantInfoJsonModel.ProductVariantInfoQuery,
    response: { 200: ProductVariantInfoJsonModel.ProductVariantInfoResponse200 },
    detail: {
      tags: ['product'],
      description: 'Get variant info.',
      operationId: 'ProductVariantInfo',
      security: [{ api_key: [], store_key: [] }],
    },
  })
