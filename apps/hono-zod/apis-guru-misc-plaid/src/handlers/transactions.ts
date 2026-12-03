import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  TransactionsEnrichGetRequestSchema,
  TransactionsGetRequestSchema,
  TransactionsRecurringGetRequestSchema,
  TransactionsRefreshRequestSchema,
  TransactionsSyncRequestSchema,
} from '../components'

export const transactionsHandler = new Hono()
  .post('/transactions/enrich', sValidator('json', TransactionsEnrichGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/transactions/get', sValidator('json', TransactionsGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/transactions/recurring/get',
    sValidator('json', TransactionsRecurringGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transactions/refresh', sValidator('json', TransactionsRefreshRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/transactions/sync', sValidator('json', TransactionsSyncRequestSchema), (c) => { throw new Error('Not implemented') })
