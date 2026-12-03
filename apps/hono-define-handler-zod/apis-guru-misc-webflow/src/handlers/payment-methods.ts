import { Hono } from 'hono'
import {
  getPaymentMethodsHandler,
  postPaymentMethodsHandler,
  optionsPaymentMethodsHandler,
  getPaymentMethodsPaymentMethodIdHandler,
  deletePaymentMethodsPaymentMethodIdHandler,
  optionsPaymentMethodsPaymentMethodIdHandler,
  patchPaymentMethodsPaymentMethodIdHandler,
} from '../routes'

export const paymentMethodsHandler = new Hono()
  .get(
    '/paymentMethods',
    getPaymentMethodsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/paymentMethods',
    postPaymentMethodsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/paymentMethods',
    optionsPaymentMethodsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/paymentMethods/:paymentMethodId',
    getPaymentMethodsPaymentMethodIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/paymentMethods/:paymentMethodId',
    deletePaymentMethodsPaymentMethodIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/paymentMethods/:paymentMethodId',
    optionsPaymentMethodsPaymentMethodIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/paymentMethods/:paymentMethodId',
    patchPaymentMethodsPaymentMethodIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
