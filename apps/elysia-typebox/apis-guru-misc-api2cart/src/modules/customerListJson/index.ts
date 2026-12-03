import { Elysia } from 'elysia'
import {
  A2CDateTimeSchema,
  CountrySchema,
  CustomerSchema,
  CustomerAddressSchema,
  CustomerGroupSchema,
  ModelResponseCustomerListSchema,
  PaginationSchema,
  ResponseCustomerListResultSchema,
  StateSchema,
} from '../../components/schemas'
import { CustomerListJsonModel } from './model'

export const customerListJson = new Elysia()
  .model({
    A2CDateTime: A2CDateTimeSchema,
    Country: CountrySchema,
    Customer: CustomerSchema,
    CustomerAddress: CustomerAddressSchema,
    CustomerGroup: CustomerGroupSchema,
    ModelResponseCustomerList: ModelResponseCustomerListSchema,
    Pagination: PaginationSchema,
    ResponseCustomerListResult: ResponseCustomerListResultSchema,
    State: StateSchema,
  })
  .get('/customer.list.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: CustomerListJsonModel.CustomerListQuery,
    response: { 200: 'ModelResponseCustomerList' },
    detail: {
      tags: ['customer'],
      description: 'Get list of customers from store.',
      operationId: 'CustomerList',
      security: [{ api_key: [], store_key: [] }],
    },
  })
