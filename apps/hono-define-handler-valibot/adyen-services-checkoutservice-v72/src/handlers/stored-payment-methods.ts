import { Hono } from 'hono'
import {
  getStoredPaymentMethodsHandler,
  postStoredPaymentMethodsHandler,
  deleteStoredPaymentMethodsStoredPaymentMethodIdHandler,
} from '../routes'

export const storedPaymentMethodsHandler = new Hono()
  .get(
    '/storedPaymentMethods',
    getStoredPaymentMethodsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/storedPaymentMethods',
    postStoredPaymentMethodsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/storedPaymentMethods/:storedPaymentMethodId',
    deleteStoredPaymentMethodsStoredPaymentMethodIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
