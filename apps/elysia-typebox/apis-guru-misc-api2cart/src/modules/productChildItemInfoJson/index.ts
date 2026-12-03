import { Elysia } from 'elysia'
import {
  A2CDateTimeSchema,
  ChildSchema,
  ImageSchema,
  ProductAdvancedPriceSchema,
  ProductChildItemCombinationSchema,
  ProductInventorySchema,
} from '../../components/schemas'
import { ProductChildItemInfoJsonModel } from './model'

export const productChildItemInfoJson = new Elysia()
  .model({
    A2CDateTime: A2CDateTimeSchema,
    Child: ChildSchema,
    Image: ImageSchema,
    ProductAdvancedPrice: ProductAdvancedPriceSchema,
    ProductChildItemCombination: ProductChildItemCombinationSchema,
    ProductInventory: ProductInventorySchema,
  })
  .get('/product.child_item.info.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProductChildItemInfoJsonModel.ProductChildItemInfoQuery,
    response: { 200: ProductChildItemInfoJsonModel.ProductChildItemInfoResponse200 },
    detail: {
      tags: ['product'],
      description: 'Get child for specific product.',
      operationId: 'ProductChildItemInfo',
      security: [{ api_key: [], store_key: [] }],
    },
  })
