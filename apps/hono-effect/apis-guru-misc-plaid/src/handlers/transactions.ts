import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  TransactionsEnrichGetRequestSchema,
  TransactionsGetRequestSchema,
  TransactionsRecurringGetRequestSchema,
  TransactionsRefreshRequestSchema,
  TransactionsSyncRequestSchema,
} from '../components'

export const transactionsHandler = new Hono()
  .post(
    '/transactions/enrich',
    sValidator('json', Schema.toStandardSchemaV1(TransactionsEnrichGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions/get',
    sValidator('json', Schema.toStandardSchemaV1(TransactionsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions/recurring/get',
    sValidator('json', Schema.toStandardSchemaV1(TransactionsRecurringGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions/refresh',
    sValidator('json', Schema.toStandardSchemaV1(TransactionsRefreshRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions/sync',
    sValidator('json', Schema.toStandardSchemaV1(TransactionsSyncRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
