import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  InvestmentsHoldingsGetRequestSchema,
  InvestmentsTransactionsGetRequestSchema,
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
