import { Hono } from 'hono'
import {
  getApiCreditcontrolAccountsHandler,
  postApiCreditcontrolAccountsHandler,
  putApiCreditcontrolAccountsAccountIdHandler,
  getApiCreditcontrolAccountsCreditAccountIdHandler,
  putApiCreditcontrolAccountsCreditAccountIdHandler,
  deleteApiCreditcontrolAccountsCreditAccountIdHandler,
  putApiCreditcontrolAccountsCreditAccountIdCreditlimitHandler,
  postApiCreditcontrolAccountsCreditAccountIdHoldersHandler,
  deleteApiCreditcontrolAccountsCreditAccountIdHoldersHolderIdHandler,
  getApiCreditcontrolAccountsCreditAccountIdInvoicesHandler,
  getApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdHandler,
  putApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdHandler,
  deleteApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdHandler,
  postApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdPaymentsHandler,
  putApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdPostponementHandler,
  getApiCreditcontrolAccountsCreditAccountIdStatementsHandler,
  putApiCreditcontrolAccountsCreditAccountIdStatementsStatementIdHandler,
  putApiCreditcontrolAccountsCreditAccountIdToleranceHandler,
  postApiCreditcontrolAccountsCreditAccountIdTransactionHandler,
  putApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdHandler,
  deleteApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdHandler,
  postApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdRefundsHandler,
  putApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdSettlementHandler,
  getApiCreditcontrolInvoicesHandler,
  getApiCreditcontrolStoreconfigHandler,
  putApiCreditcontrolStoreconfigHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/creditcontrol/accounts',
    getApiCreditcontrolAccountsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/creditcontrol/accounts',
    postApiCreditcontrolAccountsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/creditcontrol/accounts/:accountId',
    putApiCreditcontrolAccountsAccountIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/creditcontrol/accounts/:creditAccountId',
    getApiCreditcontrolAccountsCreditAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId',
    putApiCreditcontrolAccountsCreditAccountIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/creditcontrol/accounts/:creditAccountId',
    deleteApiCreditcontrolAccountsCreditAccountIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/creditlimit',
    putApiCreditcontrolAccountsCreditAccountIdCreditlimitHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/creditcontrol/accounts/:creditAccountId/holders',
    postApiCreditcontrolAccountsCreditAccountIdHoldersHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/creditcontrol/accounts/:creditAccountId/holders/:holderId',
    deleteApiCreditcontrolAccountsCreditAccountIdHoldersHolderIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/creditcontrol/accounts/:creditAccountId/invoices',
    getApiCreditcontrolAccountsCreditAccountIdInvoicesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/creditcontrol/accounts/:creditAccountId/invoices/:invoiceId',
    getApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/invoices/:invoiceId',
    putApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/creditcontrol/accounts/:creditAccountId/invoices/:invoiceId',
    deleteApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/creditcontrol/accounts/:creditAccountId/invoices/:invoiceId/payments',
    postApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdPaymentsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/invoices/:invoiceId/postponement',
    putApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdPostponementHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/creditcontrol/accounts/:creditAccountId/statements',
    getApiCreditcontrolAccountsCreditAccountIdStatementsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/statements/:statementId',
    putApiCreditcontrolAccountsCreditAccountIdStatementsStatementIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/tolerance',
    putApiCreditcontrolAccountsCreditAccountIdToleranceHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/creditcontrol/accounts/:creditAccountId/transaction',
    postApiCreditcontrolAccountsCreditAccountIdTransactionHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/transactions/:transactionId',
    putApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/creditcontrol/accounts/:creditAccountId/transactions/:transactionId',
    deleteApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/creditcontrol/accounts/:creditAccountId/transactions/:transactionId/refunds',
    postApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdRefundsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/transactions/:transactionId/settlement',
    putApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdSettlementHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/creditcontrol/invoices',
    getApiCreditcontrolInvoicesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/creditcontrol/storeconfig',
    getApiCreditcontrolStoreconfigHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/creditcontrol/storeconfig',
    putApiCreditcontrolStoreconfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
