import { Hono } from 'hono'
import {
  getBatchPaymentsHandler,
  putBatchPaymentsHandler,
  postBatchPaymentsHandler,
  getBatchPaymentsBatchPaymentIDHandler,
  postBatchPaymentsBatchPaymentIDHandler,
  getBatchPaymentsBatchPaymentIDHistoryHandler,
  putBatchPaymentsBatchPaymentIDHistoryHandler,
} from '../routes'

export const batchPaymentsHandler = new Hono()
  .get(
    '/BatchPayments',
    getBatchPaymentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/BatchPayments',
    putBatchPaymentsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/BatchPayments',
    postBatchPaymentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/BatchPayments/:BatchPaymentID',
    getBatchPaymentsBatchPaymentIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/BatchPayments/:BatchPaymentID',
    postBatchPaymentsBatchPaymentIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/BatchPayments/:BatchPaymentID/History',
    getBatchPaymentsBatchPaymentIDHistoryHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/BatchPayments/:BatchPaymentID/History',
    putBatchPaymentsBatchPaymentIDHistoryHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
