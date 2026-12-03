import { Hono } from 'hono'
import {
  getPaymentHandler,
  postPaymentHandler,
  postPaymentResetCorporatePaymentCodeHandler,
  postPaymentToggleCorporateAutoChargeHandler,
  getPaymentCardIdHandler,
  deletePaymentCardIdDeleteHandler,
  postPaymentCardIdResetPaymentCodeHandler,
} from '../routes'

export const paymentHandler = new Hono()
  .get(
    '/payment',
    getPaymentHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment',
    postPaymentHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment/reset-corporate-payment-code',
    postPaymentResetCorporatePaymentCodeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment/toggle-corporate-auto-charge',
    postPaymentToggleCorporateAutoChargeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/payment/:cardId',
    getPaymentCardIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/payment/:cardId/delete',
    deletePaymentCardIdDeleteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment/:cardId/reset-payment-code',
    postPaymentCardIdResetPaymentCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
