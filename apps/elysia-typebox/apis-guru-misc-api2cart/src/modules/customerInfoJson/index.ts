import { Elysia } from 'elysia'
import {
  A2CDateTimeSchema,
  CountrySchema,
  CustomerSchema,
  CustomerAddressSchema,
  CustomerGroupSchema,
  StateSchema,
} from '../../components/schemas'
import { CustomerInfoJsonModel } from './model'

export const customerInfoJson = new Elysia()
  .model({
    A2CDateTime: A2CDateTimeSchema,
    Country: CountrySchema,
    Customer: CustomerSchema,
    CustomerAddress: CustomerAddressSchema,
    CustomerGroup: CustomerGroupSchema,
    State: StateSchema,
  })
  .get('/customer.info.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: CustomerInfoJsonModel.CustomerInfoQuery,
    response: { 200: CustomerInfoJsonModel.CustomerInfoResponse200 },
    detail: {
      tags: ['customer'],
      description: "Get customers' details from store.",
      operationId: 'CustomerInfo',
      security: [{ api_key: [], store_key: [] }],
    },
  })
