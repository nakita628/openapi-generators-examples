import { Hono } from 'hono'
import {
  getCustomerSupportCustomersHandler,
  postCustomerSupportCustomersHandler,
  getCustomerSupportCustomersIdHandler,
  deleteCustomerSupportCustomersIdHandler,
  patchCustomerSupportCustomersIdHandler,
} from '../routes'

export const customerSupportHandler = new Hono()
  .get(
    '/customer-support/customers',
    getCustomerSupportCustomersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customer-support/customers',
    postCustomerSupportCustomersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customer-support/customers/:id',
    getCustomerSupportCustomersIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/customer-support/customers/:id',
    deleteCustomerSupportCustomersIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/customer-support/customers/:id',
    patchCustomerSupportCustomersIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
