import { Elysia } from 'elysia'
import {
  A2CDateTimeSchema,
  ImageSchema,
  ModelResponseProductListSchema,
  PaginationSchema,
  ProductSchema,
  ProductAdvancedPriceSchema,
  ProductGroupItemSchema,
  ProductGroupPriceSchema,
  ProductInventorySchema,
  ProductOptionSchema,
  ProductOptionItemSchema,
  ProductTierPriceSchema,
  ResponseProductListResultSchema,
  SpecialPriceSchema,
} from '../../components/schemas'
import { ProductListJsonModel } from './model'

export const productListJson = new Elysia()
  .model({
    A2CDateTime: A2CDateTimeSchema,
    Image: ImageSchema,
    ModelResponseProductList: ModelResponseProductListSchema,
    Pagination: PaginationSchema,
    Product: ProductSchema,
    ProductAdvancedPrice: ProductAdvancedPriceSchema,
    ProductGroupItem: ProductGroupItemSchema,
    ProductGroupPrice: ProductGroupPriceSchema,
    ProductInventory: ProductInventorySchema,
    ProductOption: ProductOptionSchema,
    ProductOptionItem: ProductOptionItemSchema,
    ProductTierPrice: ProductTierPriceSchema,
    ResponseProductListResult: ResponseProductListResultSchema,
    SpecialPrice: SpecialPriceSchema,
  })
  .get('/product.list.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProductListJsonModel.ProductListQuery,
    response: { 200: 'ModelResponseProductList' },
    detail: {
      tags: ['product'],
      description: 'Get list of products from your store. Returns 10 products by default.',
      operationId: 'ProductList',
      security: [{ api_key: [], store_key: [] }],
    },
  })
