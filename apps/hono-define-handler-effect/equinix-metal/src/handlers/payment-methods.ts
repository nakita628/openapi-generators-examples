import { Hono } from 'hono'
import {
  getPaymentMethodsIdHandler,
  putPaymentMethodsIdHandler,
  deletePaymentMethodsIdHandler,
} from '../routes'

export const paymentMethodsHandler = new Hono()
  .get(
    '/payment-methods/:id',
    getPaymentMethodsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/payment-methods/:id',
    putPaymentMethodsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/payment-methods/:id',
    deletePaymentMethodsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
