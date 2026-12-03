import { Hono } from 'hono'
import {
  postTransferGetHandler,
  postTransferRecurringGetHandler,
  postTransferAuthorizationCreateHandler,
  postTransferAuthorizationCancelHandler,
  postTransferBalanceGetHandler,
  postTransferCapabilitiesGetHandler,
  postTransferConfigurationGetHandler,
  postTransferLedgerGetHandler,
  postTransferLedgerDistributeHandler,
  postTransferLedgerDepositHandler,
  postTransferLedgerWithdrawHandler,
  postTransferOriginatorFundingAccountUpdateHandler,
  postTransferOriginatorFundingAccountCreateHandler,
  postTransferMetricsGetHandler,
  postTransferCreateHandler,
  postTransferRecurringCreateHandler,
  postTransferListHandler,
  postTransferRecurringListHandler,
  postTransferCancelHandler,
  postTransferRecurringCancelHandler,
  postTransferEventListHandler,
  postTransferLedgerEventListHandler,
  postTransferEventSyncHandler,
  postTransferSweepGetHandler,
  postTransferSweepListHandler,
  postTransferMigrateAccountHandler,
  postTransferIntentCreateHandler,
  postTransferIntentGetHandler,
  postTransferRepaymentListHandler,
  postTransferRepaymentReturnListHandler,
  postTransferPlatformRequirementSubmitHandler,
  postTransferOriginatorCreateHandler,
  postTransferQuestionnaireCreateHandler,
  postTransferDiligenceSubmitHandler,
  postTransferDiligenceDocumentUploadHandler,
  postTransferOriginatorGetHandler,
  postTransferOriginatorListHandler,
  postTransferRefundCreateHandler,
  postTransferReturnRecoverHandler,
  postTransferRefundGetHandler,
  postTransferRefundCancelHandler,
  postTransferPlatformOriginatorCreateHandler,
  postTransferPlatformPersonCreateHandler,
} from '../routes'

export const transferHandler = new Hono()
  .post(
    '/transfer/get',
    postTransferGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/recurring/get',
    postTransferRecurringGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/authorization/create',
    postTransferAuthorizationCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/authorization/cancel',
    postTransferAuthorizationCancelHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/balance/get',
    postTransferBalanceGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/capabilities/get',
    postTransferCapabilitiesGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/configuration/get',
    postTransferConfigurationGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/ledger/get',
    postTransferLedgerGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/ledger/distribute',
    postTransferLedgerDistributeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/ledger/deposit',
    postTransferLedgerDepositHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/ledger/withdraw',
    postTransferLedgerWithdrawHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/originator/funding_account/update',
    postTransferOriginatorFundingAccountUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/originator/funding_account/create',
    postTransferOriginatorFundingAccountCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/metrics/get',
    postTransferMetricsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/create',
    postTransferCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/recurring/create',
    postTransferRecurringCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/list',
    postTransferListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/recurring/list',
    postTransferRecurringListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/cancel',
    postTransferCancelHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/recurring/cancel',
    postTransferRecurringCancelHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/event/list',
    postTransferEventListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/ledger/event/list',
    postTransferLedgerEventListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/event/sync',
    postTransferEventSyncHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/sweep/get',
    postTransferSweepGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/sweep/list',
    postTransferSweepListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/migrate_account',
    postTransferMigrateAccountHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/intent/create',
    postTransferIntentCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/intent/get',
    postTransferIntentGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/repayment/list',
    postTransferRepaymentListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/repayment/return/list',
    postTransferRepaymentReturnListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/platform/requirement/submit',
    postTransferPlatformRequirementSubmitHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/originator/create',
    postTransferOriginatorCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/questionnaire/create',
    postTransferQuestionnaireCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/diligence/submit',
    postTransferDiligenceSubmitHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/diligence/document/upload',
    postTransferDiligenceDocumentUploadHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/originator/get',
    postTransferOriginatorGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/originator/list',
    postTransferOriginatorListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/refund/create',
    postTransferRefundCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/return/recover',
    postTransferReturnRecoverHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/refund/get',
    postTransferRefundGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/refund/cancel',
    postTransferRefundCancelHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/platform/originator/create',
    postTransferPlatformOriginatorCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/platform/person/create',
    postTransferPlatformPersonCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
