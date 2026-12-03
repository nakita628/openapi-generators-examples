import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  InvestmentsHoldingsGetRequestSchema,
  InvestmentsAuthGetRequestSchema,
  InvestmentsTransactionsGetRequestSchema,
  InvestmentsRefreshRequestSchema,
} from '../components'

export const investmentsHandler = new Hono()
  .post(
    '/investments/holdings/get',
    sValidator('json', Schema.toStandardSchemaV1(InvestmentsHoldingsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/investments/transactions/get',
    sValidator('json', Schema.toStandardSchemaV1(InvestmentsTransactionsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/investments/refresh',
    sValidator('json', Schema.toStandardSchemaV1(InvestmentsRefreshRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/investments/auth/get',
    sValidator('json', Schema.toStandardSchemaV1(InvestmentsAuthGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
