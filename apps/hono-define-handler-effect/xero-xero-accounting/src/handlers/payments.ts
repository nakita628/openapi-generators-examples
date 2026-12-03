import { Hono } from 'hono'
import {
  getPaymentsHandler,
  putPaymentsHandler,
  postPaymentsHandler,
  getPaymentsPaymentIDHandler,
  postPaymentsPaymentIDHandler,
  getPaymentsPaymentIDHistoryHandler,
  putPaymentsPaymentIDHistoryHandler,
} from '../routes'

export const paymentsHandler = new Hono()
  .get(
    '/Payments',
    getPaymentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Payments',
    putPaymentsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Payments',
    postPaymentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Payments/:PaymentID',
    getPaymentsPaymentIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Payments/:PaymentID',
    postPaymentsPaymentIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Payments/:PaymentID/History',
    getPaymentsPaymentIDHistoryHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Payments/:PaymentID/History',
    putPaymentsPaymentIDHistoryHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
