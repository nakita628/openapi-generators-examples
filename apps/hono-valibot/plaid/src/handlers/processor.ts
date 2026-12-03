import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
  .post('/processor/auth/get', sValidator('json', ProcessorAuthGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/processor/account/get', sValidator('json', ProcessorAccountGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/processor/investments/holdings/get',
    sValidator('json', ProcessorInvestmentsHoldingsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/investments/auth/get',
    sValidator('json', ProcessorInvestmentsAuthGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/investments/transactions/get',
    sValidator('json', ProcessorInvestmentsTransactionsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/transactions/get',
    sValidator('json', ProcessorTransactionsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/transactions/sync',
    sValidator('json', ProcessorTransactionsSyncRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/transactions/refresh',
    sValidator('json', ProcessorTransactionsRefreshRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/transactions/recurring/get',
    sValidator('json', ProcessorTransactionsRecurringGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/signal/evaluate',
    sValidator('json', ProcessorSignalEvaluateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/signal/decision/report',
    sValidator('json', ProcessorSignalDecisionReportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/signal/return/report',
    sValidator('json', ProcessorSignalReturnReportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/signal/prepare',
    sValidator('json', ProcessorSignalPrepareRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/bank_transfer/create',
    sValidator('json', ProcessorBankTransferCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/liabilities/get',
    sValidator('json', ProcessorLiabilitiesGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/processor/identity/get', sValidator('json', ProcessorIdentityGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/processor/identity/match',
    sValidator('json', ProcessorIdentityMatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/processor/balance/get', sValidator('json', ProcessorBalanceGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/processor/token/create', sValidator('json', ProcessorTokenCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/processor/token/permissions/set',
    sValidator('json', ProcessorTokenPermissionsSetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/token/permissions/get',
    sValidator('json', ProcessorTokenPermissionsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/token/webhook/update',
    sValidator('json', ProcessorTokenWebhookUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/stripe/bank_account_token/create',
    sValidator('json', ProcessorStripeBankAccountTokenCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/apex/processor_token/create',
    sValidator('json', ProcessorApexProcessorTokenCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
