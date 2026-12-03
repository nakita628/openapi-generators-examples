import { Elysia } from 'elysia'
import {
  ModelResponseAttributeListSchema,
  PaginationSchema,
  ResponseAttributeListResultSchema,
  StoreAttributeSchema,
} from '../../components/schemas'
import { AttributeListJsonModel } from './model'

export const attributeListJson = new Elysia()
  .model({
    ModelResponseAttributeList: ModelResponseAttributeListSchema,
    Pagination: PaginationSchema,
    ResponseAttributeListResult: ResponseAttributeListResultSchema,
    StoreAttribute: StoreAttributeSchema,
  })
  .get('/attribute.list.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: AttributeListJsonModel.AttributeListQuery,
    response: { 200: 'ModelResponseAttributeList' },
    detail: {
      tags: ['attribute'],
      description: 'Get attributes list',
      operationId: 'AttributeList',
      security: [{ api_key: [], store_key: [] }],
    },
  })
