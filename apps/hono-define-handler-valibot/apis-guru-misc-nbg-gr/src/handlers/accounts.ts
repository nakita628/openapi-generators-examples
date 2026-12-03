import { Hono } from 'hono'
import {
  getAccountsHandler,
  getAccountsAccountIdHandler,
  getAccountsAccountIdBalancesHandler,
  getAccountsAccountIdBeneficiariesHandler,
  getAccountsAccountIdPartiesHandler,
  getAccountsAccountIdPartyHandler,
  getAccountsAccountIdScheduledPaymentsHandler,
  getAccountsAccountIdStandingOrdersHandler,
  getAccountsAccountIdStatementsHandler,
  getAccountsAccountIdStatementsStatementIdHandler,
  getAccountsAccountIdStatementsStatementIdFileHandler,
  getAccountsAccountIdStatementsStatementIdTransactionsHandler,
  getAccountsAccountIdTransactionsHandler,
} from '../routes'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    getAccountsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId',
    getAccountsAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/balances',
    getAccountsAccountIdBalancesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/beneficiaries',
    getAccountsAccountIdBeneficiariesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/parties',
    getAccountsAccountIdPartiesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/party',
    getAccountsAccountIdPartyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/scheduled-payments',
    getAccountsAccountIdScheduledPaymentsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/standing-orders',
    getAccountsAccountIdStandingOrdersHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/statements',
    getAccountsAccountIdStatementsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/statements/:statementId',
    getAccountsAccountIdStatementsStatementIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/statements/:statementId/file',
    getAccountsAccountIdStatementsStatementIdFileHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/statements/:statementId/transactions',
    getAccountsAccountIdStatementsStatementIdTransactionsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:accountId/transactions',
    getAccountsAccountIdTransactionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
