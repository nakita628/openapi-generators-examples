import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  TransferGetRequestSchema,
  TransferRecurringGetRequestSchema,
  TransferAuthorizationCreateRequestSchema,
  TransferAuthorizationCancelRequestSchema,
  TransferCapabilitiesGetRequestSchema,
  TransferConfigurationGetRequestSchema,
  TransferMetricsGetRequestSchema,
  TransferCreateRequestSchema,
  TransferRecurringCreateRequestSchema,
  TransferListRequestSchema,
  TransferRecurringListRequestSchema,
  TransferCancelRequestSchema,
  TransferRecurringCancelRequestSchema,
  TransferEventListRequestSchema,
  TransferLedgerEventListRequestSchema,
  TransferEventSyncRequestSchema,
  TransferSweepGetRequestSchema,
  TransferSweepListRequestSchema,
  TransferBalanceGetRequestSchema,
  TransferLedgerGetRequestSchema,
  TransferLedgerDistributeRequestSchema,
  TransferLedgerDepositRequestSchema,
  TransferLedgerWithdrawRequestSchema,
  TransferOriginatorFundingAccountUpdateRequestSchema,
  TransferOriginatorFundingAccountCreateRequestSchema,
  TransferMigrateAccountRequestSchema,
  TransferOriginatorCreateRequestSchema,
  TransferQuestionnaireCreateRequestSchema,
  TransferDiligenceSubmitRequestSchema,
  TransferDiligenceDocumentUploadRequestSchema,
  TransferOriginatorGetRequestSchema,
  TransferOriginatorListRequestSchema,
  TransferRepaymentListRequestSchema,
  TransferRepaymentReturnListRequestSchema,
  TransferPlatformRequirementSubmitRequestSchema,
  TransferIntentCreateRequestSchema,
  TransferIntentGetRequestSchema,
  TransferRefundCreateRequestSchema,
  TransferReturnRecoverRequestSchema,
  TransferRefundGetRequestSchema,
  TransferRefundCancelRequestSchema,
  TransferPlatformOriginatorCreateRequestSchema,
  TransferPlatformPersonCreateRequestSchema,
} from '../components'

export const transferHandler = new Hono()
  .post('/transfer/get', tbValidator('json', TransferGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/transfer/recurring/get',
    tbValidator('json', TransferRecurringGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/authorization/create',
    tbValidator('json', TransferAuthorizationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/authorization/cancel',
    tbValidator('json', TransferAuthorizationCancelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transfer/balance/get', tbValidator('json', TransferBalanceGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/transfer/capabilities/get',
    tbValidator('json', TransferCapabilitiesGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/configuration/get',
    tbValidator('json', TransferConfigurationGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transfer/ledger/get', tbValidator('json', TransferLedgerGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/transfer/ledger/distribute',
    tbValidator('json', TransferLedgerDistributeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/ledger/deposit',
    tbValidator('json', TransferLedgerDepositRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/ledger/withdraw',
    tbValidator('json', TransferLedgerWithdrawRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/originator/funding_account/update',
    tbValidator('json', TransferOriginatorFundingAccountUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/originator/funding_account/create',
    tbValidator('json', TransferOriginatorFundingAccountCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transfer/metrics/get', tbValidator('json', TransferMetricsGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/transfer/create', tbValidator('json', TransferCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/transfer/recurring/create',
    tbValidator('json', TransferRecurringCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transfer/list', tbValidator('json', TransferListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/transfer/recurring/list',
    tbValidator('json', TransferRecurringListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transfer/cancel', tbValidator('json', TransferCancelRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/transfer/recurring/cancel',
    tbValidator('json', TransferRecurringCancelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transfer/event/list', tbValidator('json', TransferEventListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/transfer/ledger/event/list',
    tbValidator('json', TransferLedgerEventListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transfer/event/sync', tbValidator('json', TransferEventSyncRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/transfer/sweep/get', tbValidator('json', TransferSweepGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/transfer/sweep/list', tbValidator('json', TransferSweepListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/transfer/migrate_account',
    tbValidator('json', TransferMigrateAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/intent/create',
    tbValidator('json', TransferIntentCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transfer/intent/get', tbValidator('json', TransferIntentGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/transfer/repayment/list',
    tbValidator('json', TransferRepaymentListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/repayment/return/list',
    tbValidator('json', TransferRepaymentReturnListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/platform/requirement/submit',
    tbValidator('json', TransferPlatformRequirementSubmitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/originator/create',
    tbValidator('json', TransferOriginatorCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/questionnaire/create',
    tbValidator('json', TransferQuestionnaireCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/diligence/submit',
    tbValidator('json', TransferDiligenceSubmitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/diligence/document/upload',
    tbValidator('json', TransferDiligenceDocumentUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/originator/get',
    tbValidator('json', TransferOriginatorGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/originator/list',
    tbValidator('json', TransferOriginatorListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/refund/create',
    tbValidator('json', TransferRefundCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/return/recover',
    tbValidator('json', TransferReturnRecoverRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transfer/refund/get', tbValidator('json', TransferRefundGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/transfer/refund/cancel',
    tbValidator('json', TransferRefundCancelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/platform/originator/create',
    tbValidator('json', TransferPlatformOriginatorCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/platform/person/create',
    tbValidator('json', TransferPlatformPersonCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
