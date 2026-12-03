import { Elysia } from 'elysia'
import {
  A2CDateTimeSchema,
  ChildSchema,
  ImageSchema,
  ModelResponseProductChildItemListSchema,
  PaginationSchema,
  ProductAdvancedPriceSchema,
  ProductChildItemCombinationSchema,
  ProductInventorySchema,
  ResponseProductChildItemListResultSchema,
} from '../../components/schemas'
import { ProductChildItemListJsonModel } from './model'

export const productChildItemListJson = new Elysia()
  .model({
    A2CDateTime: A2CDateTimeSchema,
    Child: ChildSchema,
    Image: ImageSchema,
    ModelResponseProductChildItemList: ModelResponseProductChildItemListSchema,
    Pagination: PaginationSchema,
    ProductAdvancedPrice: ProductAdvancedPriceSchema,
    ProductChildItemCombination: ProductChildItemCombinationSchema,
    ProductInventory: ProductInventorySchema,
    ResponseProductChildItemListResult: ResponseProductChildItemListResultSchema,
  })
  .get('/product.child_item.list.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProductChildItemListJsonModel.ProductChildItemListQuery,
    response: { 200: 'ModelResponseProductChildItemList' },
    detail: {
      tags: ['product'],
      description: 'Get child items list of specific product(s).',
      operationId: 'ProductChildItemList',
      security: [{ api_key: [], store_key: [] }],
    },
  })
