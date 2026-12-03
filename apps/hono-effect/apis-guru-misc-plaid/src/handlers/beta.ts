import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
    sValidator('json', Schema.toStandardSchemaV1(CreditBankEmploymentGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/transactions/rules/v1/create',
    sValidator('json', Schema.toStandardSchemaV1(TransactionsRulesCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/transactions/rules/v1/list',
    sValidator('json', Schema.toStandardSchemaV1(TransactionsRulesListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/transactions/rules/v1/remove',
    sValidator('json', Schema.toStandardSchemaV1(TransactionsRulesRemoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/transactions/v1/enhance',
    sValidator('json', Schema.toStandardSchemaV1(TransactionsEnhanceGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
