import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  CreditBankEmploymentGetRequestSchema,
  TransactionsEnhanceGetRequestSchema,
  TransactionsRulesCreateRequestSchema,
  TransactionsRulesListRequestSchema,
  TransactionsRulesRemoveRequestSchema,
} from '../components'

export const betaHandler = new Hono()
  .post(
    '/beta/credit/v1/bank_employment/get',
    sValidator('json', CreditBankEmploymentGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/transactions/rules/v1/create',
    sValidator('json', TransactionsRulesCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/transactions/rules/v1/list',
    sValidator('json', TransactionsRulesListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/transactions/rules/v1/remove',
    sValidator('json', TransactionsRulesRemoveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/transactions/v1/enhance',
    sValidator('json', TransactionsEnhanceGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
