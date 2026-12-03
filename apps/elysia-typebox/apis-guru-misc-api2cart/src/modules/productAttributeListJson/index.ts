import { Elysia } from 'elysia'
import {
  ModelResponseProductAttributeListSchema,
  PaginationSchema,
  ProductAttributeSchema,
  ResponseProductAttributeListResultSchema,
} from '../../components/schemas'
import { ProductAttributeListJsonModel } from './model'

export const productAttributeListJson = new Elysia()
  .model({
    ModelResponseProductAttributeList: ModelResponseProductAttributeListSchema,
    Pagination: PaginationSchema,
    ProductAttribute: ProductAttributeSchema,
    ResponseProductAttributeListResult: ResponseProductAttributeListResultSchema,
  })
  .get('/product.attribute.list.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProductAttributeListJsonModel.ProductAttributeListQuery,
    response: { 200: 'ModelResponseProductAttributeList' },
    detail: {
      tags: ['product'],
      description: 'Get list of attributes and values.',
      operationId: 'ProductAttributeList',
      security: [{ api_key: [], store_key: [] }],
    },
  })
