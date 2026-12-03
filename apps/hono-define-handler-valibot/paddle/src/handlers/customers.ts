import { Hono } from 'hono'
import {
  getCustomersCustomerIdAddressesHandler,
  postCustomersCustomerIdAddressesHandler,
  getCustomersCustomerIdAddressesAddressIdHandler,
  patchCustomersCustomerIdAddressesAddressIdHandler,
  getCustomersCustomerIdBusinessesHandler,
  postCustomersCustomerIdBusinessesHandler,
  getCustomersCustomerIdBusinessesBusinessIdHandler,
  patchCustomersCustomerIdBusinessesBusinessIdHandler,
  getCustomersHandler,
  postCustomersHandler,
  getCustomersCustomerIdHandler,
  patchCustomersCustomerIdHandler,
  getCustomersCustomerIdCreditBalancesHandler,
  postCustomersCustomerIdAuthTokenHandler,
  postCustomersCustomerIdPortalSessionsHandler,
  getCustomersCustomerIdPaymentMethodsHandler,
  getCustomersCustomerIdPaymentMethodsPaymentMethodIdHandler,
  deleteCustomersCustomerIdPaymentMethodsPaymentMethodIdHandler,
} from '../routes'

export const customersHandler = new Hono()
  .get(
    '/customers/:customer_id/addresses',
    getCustomersCustomerIdAddressesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers/:customer_id/addresses',
    postCustomersCustomerIdAddressesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:customer_id/addresses/:address_id',
    getCustomersCustomerIdAddressesAddressIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/customers/:customer_id/addresses/:address_id',
    patchCustomersCustomerIdAddressesAddressIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:customer_id/businesses',
    getCustomersCustomerIdBusinessesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers/:customer_id/businesses',
    postCustomersCustomerIdBusinessesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:customer_id/businesses/:business_id',
    getCustomersCustomerIdBusinessesBusinessIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/customers/:customer_id/businesses/:business_id',
    patchCustomersCustomerIdBusinessesBusinessIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers',
    getCustomersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers',
    postCustomersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:customer_id',
    getCustomersCustomerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/customers/:customer_id',
    patchCustomersCustomerIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:customer_id/credit-balances',
    getCustomersCustomerIdCreditBalancesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers/:customer_id/auth-token',
    postCustomersCustomerIdAuthTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers/:customer_id/portal-sessions',
    postCustomersCustomerIdPortalSessionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:customer_id/payment-methods',
    getCustomersCustomerIdPaymentMethodsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:customer_id/payment-methods/:payment_method_id',
    getCustomersCustomerIdPaymentMethodsPaymentMethodIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/customers/:customer_id/payment-methods/:payment_method_id',
    deleteCustomersCustomerIdPaymentMethodsPaymentMethodIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
