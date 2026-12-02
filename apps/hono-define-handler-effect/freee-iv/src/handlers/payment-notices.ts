import { Hono } from 'hono'
import {
  getPaymentNoticesHandler,
  postPaymentNoticesHandler,
  getPaymentNoticesTemplatesHandler,
  getPaymentNoticesIdHandler,
  putPaymentNoticesIdHandler,
  putPaymentNoticesIdCancelHandler,
  putPaymentNoticesIdUncancelHandler,
} from '../routes'

export const paymentNoticesHandler = new Hono()
  .get(
    '/payment_notices',
    getPaymentNoticesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment_notices',
    postPaymentNoticesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/payment_notices/templates',
    getPaymentNoticesTemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/payment_notices/:id',
    getPaymentNoticesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/payment_notices/:id',
    putPaymentNoticesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/payment_notices/:id/cancel',
    putPaymentNoticesIdCancelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/payment_notices/:id/uncancel',
    putPaymentNoticesIdUncancelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
