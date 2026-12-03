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
import { ProductVariantListJsonModel } from './model'

export const productVariantListJson = new Elysia()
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
  .get('/product.variant.list.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProductVariantListJsonModel.ProductVariantListQuery,
    response: { 200: ProductVariantListJsonModel.ProductVariantListResponse200 },
    detail: {
      tags: ['product'],
      description: 'Get list variants.',
      operationId: 'ProductVariantList',
      security: [{ api_key: [], store_key: [] }],
    },
  })
