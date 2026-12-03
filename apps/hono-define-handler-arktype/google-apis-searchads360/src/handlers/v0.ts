import { Hono } from 'hono'
import {
  getV0CustomersCustomerIdCustomColumnsHandler,
  postV0CustomersCustomerIdSearchAds360SearchHandler,
  postV0CustomersCustomerIdSearchAds360SearchStreamHandler,
  postV0SearchAds360FieldsSearchHandler,
  getV0ResourceNameHandler,
} from '../routes'

export const v0Handler = new Hono()
  .get(
    '/v0/customers/:customerId/customColumns',
    getV0CustomersCustomerIdCustomColumnsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0/customers/:customerId/searchAds360:search',
    postV0CustomersCustomerIdSearchAds360SearchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0/customers/:customerId/searchAds360:searchStream',
    postV0CustomersCustomerIdSearchAds360SearchStreamHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v0/searchAds360Fields:search',
    postV0SearchAds360FieldsSearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v0/:resourceName',
    getV0ResourceNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
