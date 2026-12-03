import { Elysia } from 'elysia'
import {
  A2CDateTimeSchema,
  ChildSchema,
  ImageSchema,
  ProductAdvancedPriceSchema,
  ProductChildItemCombinationSchema,
  ProductInventorySchema,
} from '../../components/schemas'
import { ProductChildItemFindJsonModel } from './model'

export const productChildItemFindJson = new Elysia()
  .model({
    A2CDateTime: A2CDateTimeSchema,
    Child: ChildSchema,
    Image: ImageSchema,
    ProductAdvancedPrice: ProductAdvancedPriceSchema,
    ProductChildItemCombination: ProductChildItemCombinationSchema,
    ProductInventory: ProductInventorySchema,
  })
  .get('/product.child_item.find.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProductChildItemFindJsonModel.ProductChildItemFindQuery,
    response: { 200: ProductChildItemFindJsonModel.ProductChildItemFindResponse200 },
    detail: {
      tags: ['product'],
      description:
        'Search product child item (bundled item or configurable product variant) in store catalog.',
      operationId: 'ProductChildItemFind',
      security: [{ api_key: [], store_key: [] }],
    },
  })
