import { Elysia } from 'elysia'
import {
  CustomerGroupSchema,
  ModelResponseCustomerGroupListSchema,
  PaginationSchema,
  ResponseCustomerGroupListResultSchema,
} from '../../components/schemas'
import { CustomerGroupListJsonModel } from './model'

export const customerGroupListJson = new Elysia()
  .model({
    CustomerGroup: CustomerGroupSchema,
    ModelResponseCustomerGroupList: ModelResponseCustomerGroupListSchema,
    Pagination: PaginationSchema,
    ResponseCustomerGroupListResult: ResponseCustomerGroupListResultSchema,
  })
  .get('/customer.group.list.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: CustomerGroupListJsonModel.CustomerGroupListQuery,
    response: { 200: 'ModelResponseCustomerGroupList' },
    detail: {
      tags: ['customer'],
      description: 'Get list of customers groups.',
      operationId: 'CustomerGroupList',
      security: [{ api_key: [], store_key: [] }],
    },
  })
