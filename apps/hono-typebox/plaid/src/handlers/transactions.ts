import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  TransactionsGetRequestSchema,
  TransactionsRefreshRequestSchema,
  TransactionsRecurringGetRequestSchema,
  TransactionsSyncRequestSchema,
  TransactionsEnrichRequestSchema,
} from '../components'

export const transactionsHandler = new Hono()
  .post('/transactions/get', tbValidator('json', TransactionsGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/transactions/refresh', tbValidator('json', TransactionsRefreshRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/transactions/recurring/get',
    tbValidator('json', TransactionsRecurringGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transactions/sync', tbValidator('json', TransactionsSyncRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/transactions/enrich', tbValidator('json', TransactionsEnrichRequestSchema), (c) => { throw new Error('Not implemented') })
