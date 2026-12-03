import { Hono } from 'hono'
import {
  postPaymentsCancelHandler,
  postPaymentsConfirmHandler,
  postPaymentsDetailsHandler,
} from '../routes'

export const paymentsHandler = new Hono()
  .post(
    '/payments/cancel',
    postPaymentsCancelHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payments/confirm',
    postPaymentsConfirmHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payments/details',
    postPaymentsDetailsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
