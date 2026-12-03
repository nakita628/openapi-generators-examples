import { Hono } from 'hono'
import {
  getLinkedTransactionsHandler,
  putLinkedTransactionsHandler,
  getLinkedTransactionsLinkedTransactionIDHandler,
  postLinkedTransactionsLinkedTransactionIDHandler,
  deleteLinkedTransactionsLinkedTransactionIDHandler,
} from '../routes'

export const linkedTransactionsHandler = new Hono()
  .get(
    '/LinkedTransactions',
    getLinkedTransactionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/LinkedTransactions',
    putLinkedTransactionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/LinkedTransactions/:LinkedTransactionID',
    getLinkedTransactionsLinkedTransactionIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/LinkedTransactions/:LinkedTransactionID',
    postLinkedTransactionsLinkedTransactionIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/LinkedTransactions/:LinkedTransactionID',
    deleteLinkedTransactionsLinkedTransactionIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
