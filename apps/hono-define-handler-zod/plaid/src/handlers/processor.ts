import { Hono } from 'hono'
import {
  postProcessorAuthGetHandler,
  postProcessorAccountGetHandler,
  postProcessorInvestmentsHoldingsGetHandler,
  postProcessorInvestmentsAuthGetHandler,
  postProcessorInvestmentsTransactionsGetHandler,
  postProcessorTransactionsGetHandler,
  postProcessorTransactionsSyncHandler,
  postProcessorTransactionsRefreshHandler,
  postProcessorTransactionsRecurringGetHandler,
  postProcessorSignalEvaluateHandler,
  postProcessorSignalDecisionReportHandler,
  postProcessorSignalReturnReportHandler,
  postProcessorSignalPrepareHandler,
  postProcessorBankTransferCreateHandler,
  postProcessorLiabilitiesGetHandler,
  postProcessorIdentityGetHandler,
  postProcessorIdentityMatchHandler,
  postProcessorBalanceGetHandler,
  postProcessorTokenCreateHandler,
  postProcessorTokenPermissionsSetHandler,
  postProcessorTokenPermissionsGetHandler,
  postProcessorTokenWebhookUpdateHandler,
  postProcessorStripeBankAccountTokenCreateHandler,
  postProcessorApexProcessorTokenCreateHandler,
} from '../routes'

export const processorHandler = new Hono()
  .post(
    '/processor/auth/get',
    postProcessorAuthGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/processor/account/get',
    postProcessorAccountGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/processor/investments/holdings/get',
    postProcessorInvestmentsHoldingsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/processor/investments/auth/get',
    postProcessorInvestmentsAuthGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/processor/investments/transactions/get',
    postProcessorInvestmentsTransactionsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/processor/transactions/get',
    postProcessorTransactionsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/processor/transactions/sync',
    postProcessorTransactionsSyncHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/processor/transactions/refresh',
    postProcessorTransactionsRefreshHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/processor/transactions/recurring/get',
    postProcessorTransactionsRecurringGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/processor/signal/evaluate',
    postProcessorSignalEvaluateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/processor/signal/decision/report',
    postProcessorSignalDecisionReportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/processor/signal/return/report',
    postProcessorSignalReturnReportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/processor/signal/prepare',
    postProcessorSignalPrepareHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/processor/bank_transfer/create',
    postProcessorBankTransferCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/processor/liabilities/get',
    postProcessorLiabilitiesGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/processor/identity/get',
    postProcessorIdentityGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/processor/identity/match',
    postProcessorIdentityMatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/processor/balance/get',
    postProcessorBalanceGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/processor/token/create',
    postProcessorTokenCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/processor/token/permissions/set',
    postProcessorTokenPermissionsSetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/processor/token/permissions/get',
    postProcessorTokenPermissionsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/processor/token/webhook/update',
    postProcessorTokenWebhookUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/processor/stripe/bank_account_token/create',
    postProcessorStripeBankAccountTokenCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/processor/apex/processor_token/create',
    postProcessorApexProcessorTokenCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
