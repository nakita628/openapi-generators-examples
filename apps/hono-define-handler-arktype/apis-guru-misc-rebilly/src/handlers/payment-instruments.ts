import { Hono } from 'hono'
import {
  getPaymentInstrumentsHandler,
  postPaymentInstrumentsHandler,
  getPaymentInstrumentsIdHandler,
  patchPaymentInstrumentsIdHandler,
  postPaymentInstrumentsIdDeactivationHandler,
} from '../routes'

export const paymentInstrumentsHandler = new Hono()
  .get(
    '/payment-instruments',
    getPaymentInstrumentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment-instruments',
    postPaymentInstrumentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/payment-instruments/:id',
    getPaymentInstrumentsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/payment-instruments/:id',
    patchPaymentInstrumentsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment-instruments/:id/deactivation',
    postPaymentInstrumentsIdDeactivationHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
