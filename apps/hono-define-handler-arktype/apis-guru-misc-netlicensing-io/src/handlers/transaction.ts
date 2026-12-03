import { Hono } from 'hono'
import {
  getTransactionHandler,
  postTransactionHandler,
  getTransactionTransactionNumberHandler,
  postTransactionTransactionNumberHandler,
} from '../routes'

export const transactionHandler = new Hono()
  .get(
    '/transaction',
    getTransactionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transaction',
    postTransactionHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/transaction/:transactionNumber',
    getTransactionTransactionNumberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transaction/:transactionNumber',
    postTransactionTransactionNumberHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
