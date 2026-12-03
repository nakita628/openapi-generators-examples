import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
  .post(
    '/processor/auth/get',
    sValidator('json', Schema.toStandardSchemaV1(ProcessorAuthGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/account/get',
    sValidator('json', Schema.toStandardSchemaV1(ProcessorAccountGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/investments/holdings/get',
    sValidator('json', Schema.toStandardSchemaV1(ProcessorInvestmentsHoldingsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/investments/auth/get',
    sValidator('json', Schema.toStandardSchemaV1(ProcessorInvestmentsAuthGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/investments/transactions/get',
    sValidator('json', Schema.toStandardSchemaV1(ProcessorInvestmentsTransactionsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/transactions/get',
    sValidator('json', Schema.toStandardSchemaV1(ProcessorTransactionsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/transactions/sync',
    sValidator('json', Schema.toStandardSchemaV1(ProcessorTransactionsSyncRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/transactions/refresh',
    sValidator('json', Schema.toStandardSchemaV1(ProcessorTransactionsRefreshRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/transactions/recurring/get',
    sValidator('json', Schema.toStandardSchemaV1(ProcessorTransactionsRecurringGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/signal/evaluate',
    sValidator('json', Schema.toStandardSchemaV1(ProcessorSignalEvaluateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/signal/decision/report',
    sValidator('json', Schema.toStandardSchemaV1(ProcessorSignalDecisionReportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/signal/return/report',
    sValidator('json', Schema.toStandardSchemaV1(ProcessorSignalReturnReportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/signal/prepare',
    sValidator('json', Schema.toStandardSchemaV1(ProcessorSignalPrepareRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/bank_transfer/create',
    sValidator('json', Schema.toStandardSchemaV1(ProcessorBankTransferCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/liabilities/get',
    sValidator('json', Schema.toStandardSchemaV1(ProcessorLiabilitiesGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/identity/get',
    sValidator('json', Schema.toStandardSchemaV1(ProcessorIdentityGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/identity/match',
    sValidator('json', Schema.toStandardSchemaV1(ProcessorIdentityMatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/balance/get',
    sValidator('json', Schema.toStandardSchemaV1(ProcessorBalanceGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/token/create',
    sValidator('json', Schema.toStandardSchemaV1(ProcessorTokenCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/token/permissions/set',
    sValidator('json', Schema.toStandardSchemaV1(ProcessorTokenPermissionsSetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/token/permissions/get',
    sValidator('json', Schema.toStandardSchemaV1(ProcessorTokenPermissionsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/token/webhook/update',
    sValidator('json', Schema.toStandardSchemaV1(ProcessorTokenWebhookUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/stripe/bank_account_token/create',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ProcessorStripeBankAccountTokenCreateRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/apex/processor_token/create',
    sValidator('json', Schema.toStandardSchemaV1(ProcessorApexProcessorTokenCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
