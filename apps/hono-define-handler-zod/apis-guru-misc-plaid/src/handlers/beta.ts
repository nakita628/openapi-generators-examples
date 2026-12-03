import { Hono } from 'hono'
import {
  postBetaCreditV1BankEmploymentGetHandler,
  postBetaTransactionsRulesV1CreateHandler,
  postBetaTransactionsRulesV1ListHandler,
  postBetaTransactionsRulesV1RemoveHandler,
  postBetaTransactionsV1EnhanceHandler,
} from '../routes'

export const betaHandler = new Hono()
  .post(
    '/beta/credit/v1/bank_employment/get',
    postBetaCreditV1BankEmploymentGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/beta/transactions/rules/v1/create',
    postBetaTransactionsRulesV1CreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/beta/transactions/rules/v1/list',
    postBetaTransactionsRulesV1ListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/beta/transactions/rules/v1/remove',
    postBetaTransactionsRulesV1RemoveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/beta/transactions/v1/enhance',
    postBetaTransactionsV1EnhanceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
