import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  TransactionsGetRequestSchema,
  TransactionsRefreshRequestSchema,
  TransactionsRecurringGetRequestSchema,
  TransactionsSyncRequestSchema,
  TransactionsEnrichRequestSchema,
} from '../components'

export const transactionsHandler = new Hono()
  .post('/transactions/get', sValidator('json', TransactionsGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/transactions/refresh', sValidator('json', TransactionsRefreshRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/transactions/recurring/get',
    sValidator('json', TransactionsRecurringGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transactions/sync', sValidator('json', TransactionsSyncRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/transactions/enrich', sValidator('json', TransactionsEnrichRequestSchema), (c) => { throw new Error('Not implemented') })
