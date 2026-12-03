import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
  .post(
    '/transfer/get',
    sValidator('json', Schema.toStandardSchemaV1(TransferGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/recurring/get',
    sValidator('json', Schema.toStandardSchemaV1(TransferRecurringGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/authorization/create',
    sValidator('json', Schema.toStandardSchemaV1(TransferAuthorizationCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/authorization/cancel',
    sValidator('json', Schema.toStandardSchemaV1(TransferAuthorizationCancelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/balance/get',
    sValidator('json', Schema.toStandardSchemaV1(TransferBalanceGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/capabilities/get',
    sValidator('json', Schema.toStandardSchemaV1(TransferCapabilitiesGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/configuration/get',
    sValidator('json', Schema.toStandardSchemaV1(TransferConfigurationGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/ledger/get',
    sValidator('json', Schema.toStandardSchemaV1(TransferLedgerGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/ledger/distribute',
    sValidator('json', Schema.toStandardSchemaV1(TransferLedgerDistributeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/ledger/deposit',
    sValidator('json', Schema.toStandardSchemaV1(TransferLedgerDepositRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/ledger/withdraw',
    sValidator('json', Schema.toStandardSchemaV1(TransferLedgerWithdrawRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/originator/funding_account/update',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(TransferOriginatorFundingAccountUpdateRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/originator/funding_account/create',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(TransferOriginatorFundingAccountCreateRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/metrics/get',
    sValidator('json', Schema.toStandardSchemaV1(TransferMetricsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/create',
    sValidator('json', Schema.toStandardSchemaV1(TransferCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/recurring/create',
    sValidator('json', Schema.toStandardSchemaV1(TransferRecurringCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/list',
    sValidator('json', Schema.toStandardSchemaV1(TransferListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/recurring/list',
    sValidator('json', Schema.toStandardSchemaV1(TransferRecurringListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/cancel',
    sValidator('json', Schema.toStandardSchemaV1(TransferCancelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/recurring/cancel',
    sValidator('json', Schema.toStandardSchemaV1(TransferRecurringCancelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/event/list',
    sValidator('json', Schema.toStandardSchemaV1(TransferEventListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/ledger/event/list',
    sValidator('json', Schema.toStandardSchemaV1(TransferLedgerEventListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/event/sync',
    sValidator('json', Schema.toStandardSchemaV1(TransferEventSyncRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/sweep/get',
    sValidator('json', Schema.toStandardSchemaV1(TransferSweepGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/sweep/list',
    sValidator('json', Schema.toStandardSchemaV1(TransferSweepListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/migrate_account',
    sValidator('json', Schema.toStandardSchemaV1(TransferMigrateAccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/intent/create',
    sValidator('json', Schema.toStandardSchemaV1(TransferIntentCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/intent/get',
    sValidator('json', Schema.toStandardSchemaV1(TransferIntentGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/repayment/list',
    sValidator('json', Schema.toStandardSchemaV1(TransferRepaymentListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/repayment/return/list',
    sValidator('json', Schema.toStandardSchemaV1(TransferRepaymentReturnListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/platform/requirement/submit',
    sValidator('json', Schema.toStandardSchemaV1(TransferPlatformRequirementSubmitRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/originator/create',
    sValidator('json', Schema.toStandardSchemaV1(TransferOriginatorCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/questionnaire/create',
    sValidator('json', Schema.toStandardSchemaV1(TransferQuestionnaireCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/diligence/submit',
    sValidator('json', Schema.toStandardSchemaV1(TransferDiligenceSubmitRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/diligence/document/upload',
    sValidator('json', Schema.toStandardSchemaV1(TransferDiligenceDocumentUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/originator/get',
    sValidator('json', Schema.toStandardSchemaV1(TransferOriginatorGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/originator/list',
    sValidator('json', Schema.toStandardSchemaV1(TransferOriginatorListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/refund/create',
    sValidator('json', Schema.toStandardSchemaV1(TransferRefundCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/return/recover',
    sValidator('json', Schema.toStandardSchemaV1(TransferReturnRecoverRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/refund/get',
    sValidator('json', Schema.toStandardSchemaV1(TransferRefundGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/refund/cancel',
    sValidator('json', Schema.toStandardSchemaV1(TransferRefundCancelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/platform/originator/create',
    sValidator('json', Schema.toStandardSchemaV1(TransferPlatformOriginatorCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/platform/person/create',
    sValidator('json', Schema.toStandardSchemaV1(TransferPlatformPersonCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
