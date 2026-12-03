import { Elysia } from 'elysia'
import {
  CustomerAttributeSchema,
  CustomerAttributeValueSchema,
  ModelResponseCustomerAttributeListSchema,
  PaginationSchema,
  ResponseCustomerAttributeListResultSchema,
} from '../../components/schemas'
import { CustomerAttributeListJsonModel } from './model'

export const customerAttributeListJson = new Elysia()
  .model({
    CustomerAttribute: CustomerAttributeSchema,
    CustomerAttributeValue: CustomerAttributeValueSchema,
    ModelResponseCustomerAttributeList: ModelResponseCustomerAttributeListSchema,
    Pagination: PaginationSchema,
    ResponseCustomerAttributeListResult: ResponseCustomerAttributeListResultSchema,
  })
  .get('/customer.attribute.list.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: CustomerAttributeListJsonModel.CustomerAttributeListQuery,
    response: { 200: 'ModelResponseCustomerAttributeList' },
    detail: {
      tags: ['customer'],
      description: 'Get attributes for specific customer',
      operationId: 'CustomerAttributeList',
      security: [{ api_key: [], store_key: [] }],
    },
  })
