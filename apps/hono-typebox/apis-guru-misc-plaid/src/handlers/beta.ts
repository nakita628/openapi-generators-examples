import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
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
    tbValidator('json', CreditBankEmploymentGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/transactions/rules/v1/create',
    tbValidator('json', TransactionsRulesCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/transactions/rules/v1/list',
    tbValidator('json', TransactionsRulesListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/transactions/rules/v1/remove',
    tbValidator('json', TransactionsRulesRemoveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/transactions/v1/enhance',
    tbValidator('json', TransactionsEnhanceGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
