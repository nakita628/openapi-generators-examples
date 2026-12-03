import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  ProcessorAuthGetRequestSchema,
  ProcessorAccountGetRequestSchema,
  ProcessorInvestmentsHoldingsGetRequestSchema,
  ProcessorInvestmentsAuthGetRequestSchema,
  ProcessorTransactionsGetRequestSchema,
  ProcessorTransactionsSyncRequestSchema,
  ProcessorTransactionsRefreshRequestSchema,
  ProcessorTransactionsRecurringGetRequestSchema,
  ProcessorBankTransferCreateRequestSchema,
  ProcessorLiabilitiesGetRequestSchema,
  ProcessorIdentityGetRequestSchema,
  ProcessorIdentityMatchRequestSchema,
  ProcessorBalanceGetRequestSchema,
  ProcessorInvestmentsTransactionsGetRequestSchema,
  ProcessorTokenCreateRequestSchema,
  ProcessorTokenPermissionsSetRequestSchema,
  ProcessorTokenPermissionsGetRequestSchema,
  ProcessorTokenWebhookUpdateRequestSchema,
  ProcessorStripeBankAccountTokenCreateRequestSchema,
  ProcessorApexProcessorTokenCreateRequestSchema,
  ProcessorSignalEvaluateRequestSchema,
  ProcessorSignalDecisionReportRequestSchema,
  ProcessorSignalReturnReportRequestSchema,
  ProcessorSignalPrepareRequestSchema,
} from '../components'

export const processorHandler = new Hono()
  .post('/processor/auth/get', tbValidator('json', ProcessorAuthGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/processor/account/get', tbValidator('json', ProcessorAccountGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/processor/investments/holdings/get',
    tbValidator('json', ProcessorInvestmentsHoldingsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/investments/auth/get',
    tbValidator('json', ProcessorInvestmentsAuthGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/investments/transactions/get',
    tbValidator('json', ProcessorInvestmentsTransactionsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/transactions/get',
    tbValidator('json', ProcessorTransactionsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/transactions/sync',
    tbValidator('json', ProcessorTransactionsSyncRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/transactions/refresh',
    tbValidator('json', ProcessorTransactionsRefreshRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/transactions/recurring/get',
    tbValidator('json', ProcessorTransactionsRecurringGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/signal/evaluate',
    tbValidator('json', ProcessorSignalEvaluateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/signal/decision/report',
    tbValidator('json', ProcessorSignalDecisionReportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/signal/return/report',
    tbValidator('json', ProcessorSignalReturnReportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/signal/prepare',
    tbValidator('json', ProcessorSignalPrepareRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/bank_transfer/create',
    tbValidator('json', ProcessorBankTransferCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/liabilities/get',
    tbValidator('json', ProcessorLiabilitiesGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/identity/get',
    tbValidator('json', ProcessorIdentityGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/identity/match',
    tbValidator('json', ProcessorIdentityMatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/processor/balance/get', tbValidator('json', ProcessorBalanceGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/processor/token/create',
    tbValidator('json', ProcessorTokenCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/token/permissions/set',
    tbValidator('json', ProcessorTokenPermissionsSetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/token/permissions/get',
    tbValidator('json', ProcessorTokenPermissionsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/token/webhook/update',
    tbValidator('json', ProcessorTokenWebhookUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/stripe/bank_account_token/create',
    tbValidator('json', ProcessorStripeBankAccountTokenCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/apex/processor_token/create',
    tbValidator('json', ProcessorApexProcessorTokenCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
