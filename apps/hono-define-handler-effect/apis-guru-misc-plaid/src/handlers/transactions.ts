import { Hono } from 'hono'
import {
  postTransactionsEnrichHandler,
  postTransactionsGetHandler,
  postTransactionsRecurringGetHandler,
  postTransactionsRefreshHandler,
  postTransactionsSyncHandler,
} from '../routes'

export const transactionsHandler = new Hono()
  .post(
    '/transactions/enrich',
    postTransactionsEnrichHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transactions/get',
    postTransactionsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transactions/recurring/get',
    postTransactionsRecurringGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transactions/refresh',
    postTransactionsRefreshHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transactions/sync',
    postTransactionsSyncHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
