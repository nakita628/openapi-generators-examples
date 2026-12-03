import { Hono } from 'hono'
import {
  postAccountHoldersHandler,
  getAccountHoldersIdHandler,
  patchAccountHoldersIdHandler,
  getAccountHoldersIdBalanceAccountsHandler,
  getAccountHoldersIdTaxFormsHandler,
  getAccountHoldersIdTransactionRulesHandler,
  getAccountHoldersIdTaxFormSummaryHandler,
} from '../routes'

export const accountHoldersHandler = new Hono()
  .post(
    '/accountHolders',
    postAccountHoldersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accountHolders/:id',
    getAccountHoldersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/accountHolders/:id',
    patchAccountHoldersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accountHolders/:id/balanceAccounts',
    getAccountHoldersIdBalanceAccountsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accountHolders/:id/taxForms',
    getAccountHoldersIdTaxFormsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accountHolders/:id/transactionRules',
    getAccountHoldersIdTransactionRulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accountHolders/:id/taxFormSummary',
    getAccountHoldersIdTaxFormSummaryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
