import { Elysia } from 'elysia'
import {
  CartMetaDataSchema,
  ModelResponseCartMetaDataListSchema,
  PaginationSchema,
  ResponseCartMetaDataListResultSchema,
} from '../../components/schemas'
import { CartMetaDataListJsonModel } from './model'

export const cartMetaDataListJson = new Elysia()
  .model({
    CartMetaData: CartMetaDataSchema,
    ModelResponseCartMetaDataList: ModelResponseCartMetaDataListSchema,
    Pagination: PaginationSchema,
    ResponseCartMetaDataListResult: ResponseCartMetaDataListResultSchema,
  })
  .get('/cart.meta_data.list.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: CartMetaDataListJsonModel.CartMetaDataListQuery,
    response: { 200: 'ModelResponseCartMetaDataList' },
    detail: {
      tags: ['cart'],
      description: 'Get entity meta data',
      operationId: 'CartMetaDataList',
      security: [{ api_key: [], store_key: [] }],
    },
  })
