import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
  .post('/transfer/get', sValidator('json', TransferGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/transfer/recurring/get', sValidator('json', TransferRecurringGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/transfer/authorization/create',
    sValidator('json', TransferAuthorizationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/authorization/cancel',
    sValidator('json', TransferAuthorizationCancelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transfer/balance/get', sValidator('json', TransferBalanceGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/transfer/capabilities/get',
    sValidator('json', TransferCapabilitiesGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/configuration/get',
    sValidator('json', TransferConfigurationGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transfer/ledger/get', sValidator('json', TransferLedgerGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/transfer/ledger/distribute',
    sValidator('json', TransferLedgerDistributeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/ledger/deposit',
    sValidator('json', TransferLedgerDepositRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/ledger/withdraw',
    sValidator('json', TransferLedgerWithdrawRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/originator/funding_account/update',
    sValidator('json', TransferOriginatorFundingAccountUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/originator/funding_account/create',
    sValidator('json', TransferOriginatorFundingAccountCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transfer/metrics/get', sValidator('json', TransferMetricsGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/transfer/create', sValidator('json', TransferCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/transfer/recurring/create',
    sValidator('json', TransferRecurringCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transfer/list', sValidator('json', TransferListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/transfer/recurring/list',
    sValidator('json', TransferRecurringListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transfer/cancel', sValidator('json', TransferCancelRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/transfer/recurring/cancel',
    sValidator('json', TransferRecurringCancelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transfer/event/list', sValidator('json', TransferEventListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/transfer/ledger/event/list',
    sValidator('json', TransferLedgerEventListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transfer/event/sync', sValidator('json', TransferEventSyncRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/transfer/sweep/get', sValidator('json', TransferSweepGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/transfer/sweep/list', sValidator('json', TransferSweepListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/transfer/migrate_account',
    sValidator('json', TransferMigrateAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transfer/intent/create', sValidator('json', TransferIntentCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/transfer/intent/get', sValidator('json', TransferIntentGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/transfer/repayment/list',
    sValidator('json', TransferRepaymentListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/repayment/return/list',
    sValidator('json', TransferRepaymentReturnListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/platform/requirement/submit',
    sValidator('json', TransferPlatformRequirementSubmitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/originator/create',
    sValidator('json', TransferOriginatorCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/questionnaire/create',
    sValidator('json', TransferQuestionnaireCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/diligence/submit',
    sValidator('json', TransferDiligenceSubmitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/diligence/document/upload',
    sValidator('json', TransferDiligenceDocumentUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/originator/get',
    sValidator('json', TransferOriginatorGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/originator/list',
    sValidator('json', TransferOriginatorListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transfer/refund/create', sValidator('json', TransferRefundCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/transfer/return/recover',
    sValidator('json', TransferReturnRecoverRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transfer/refund/get', sValidator('json', TransferRefundGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/transfer/refund/cancel', sValidator('json', TransferRefundCancelRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/transfer/platform/originator/create',
    sValidator('json', TransferPlatformOriginatorCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/platform/person/create',
    sValidator('json', TransferPlatformPersonCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
