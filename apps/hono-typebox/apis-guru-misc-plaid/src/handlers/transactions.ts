import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  TransactionsEnrichGetRequestSchema,
  TransactionsGetRequestSchema,
  TransactionsRecurringGetRequestSchema,
  TransactionsRefreshRequestSchema,
  TransactionsSyncRequestSchema,
} from '../components'

export const transactionsHandler = new Hono()
  .post('/transactions/enrich', tbValidator('json', TransactionsEnrichGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/transactions/get', tbValidator('json', TransactionsGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/transactions/recurring/get',
    tbValidator('json', TransactionsRecurringGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transactions/refresh', tbValidator('json', TransactionsRefreshRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/transactions/sync', tbValidator('json', TransactionsSyncRequestSchema), (c) => { throw new Error('Not implemented') })
