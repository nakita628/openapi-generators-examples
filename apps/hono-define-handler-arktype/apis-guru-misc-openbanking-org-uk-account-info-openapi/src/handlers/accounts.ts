import { Hono } from 'hono'
import {
  getAccountsHandler,
  getAccountsAccountIdHandler,
  getAccountsAccountIdBalancesHandler,
  getAccountsAccountIdBeneficiariesHandler,
  getAccountsAccountIdDirectDebitsHandler,
  getAccountsAccountIdOffersHandler,
  getAccountsAccountIdPartiesHandler,
  getAccountsAccountIdPartyHandler,
  getAccountsAccountIdProductHandler,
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
    '/accounts/:AccountId',
    getAccountsAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:AccountId/balances',
    getAccountsAccountIdBalancesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:AccountId/beneficiaries',
    getAccountsAccountIdBeneficiariesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:AccountId/direct-debits',
    getAccountsAccountIdDirectDebitsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:AccountId/offers',
    getAccountsAccountIdOffersHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:AccountId/parties',
    getAccountsAccountIdPartiesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:AccountId/party',
    getAccountsAccountIdPartyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:AccountId/product',
    getAccountsAccountIdProductHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:AccountId/scheduled-payments',
    getAccountsAccountIdScheduledPaymentsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:AccountId/standing-orders',
    getAccountsAccountIdStandingOrdersHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:AccountId/statements',
    getAccountsAccountIdStatementsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:AccountId/statements/:StatementId',
    getAccountsAccountIdStatementsStatementIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:AccountId/statements/:StatementId/file',
    getAccountsAccountIdStatementsStatementIdFileHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:AccountId/statements/:StatementId/transactions',
    getAccountsAccountIdStatementsStatementIdTransactionsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:AccountId/transactions',
    getAccountsAccountIdTransactionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
