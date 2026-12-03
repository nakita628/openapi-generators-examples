import { Hono } from 'hono'
import {
  postSandboxTransactionsCreateHandler,
  postSandboxProcessorTokenCreateHandler,
  postSandboxPublicTokenCreateHandler,
  postSandboxItemFireWebhookHandler,
  postSandboxUserFireWebhookHandler,
  postSandboxItemResetLoginHandler,
  postSandboxItemApplicationSeedHandler,
  postSandboxFdxConsentSeedHandler,
  postSandboxItemSetVerificationStatusHandler,
  postSandboxUserResetLoginHandler,
  postSandboxBankTransferSimulateHandler,
  postSandboxTransferSweepSimulateHandler,
  postSandboxTransferSimulateHandler,
  postSandboxTransferRefundSimulateHandler,
  postSandboxTransferLedgerSimulateAvailableHandler,
  postSandboxTransferLedgerDepositSimulateHandler,
  postSandboxTransferLedgerWithdrawSimulateHandler,
  postSandboxTransferFireWebhookHandler,
  postSandboxTransferTestClockCreateHandler,
  postSandboxTransferTestClockAdvanceHandler,
  postSandboxTransferTestClockGetHandler,
  postSandboxTransferTestClockListHandler,
  postSandboxPaymentProfileResetLoginHandler,
  postSandboxPaymentSimulateHandler,
  postSandboxBankTransferFireWebhookHandler,
  postSandboxIncomeFireWebhookHandler,
  postSandboxBankIncomeFireWebhookHandler,
  postSandboxCraCashflowUpdatesUpdateHandler,
  postSandboxCraServicingSimulateHandler,
  postSandboxOauthSelectAccountsHandler,
} from '../routes'

export const sandboxHandler = new Hono()
  .post(
    '/sandbox/transactions/create',
    postSandboxTransactionsCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/processor_token/create',
    postSandboxProcessorTokenCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/public_token/create',
    postSandboxPublicTokenCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/item/fire_webhook',
    postSandboxItemFireWebhookHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/user/fire_webhook',
    postSandboxUserFireWebhookHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/item/reset_login',
    postSandboxItemResetLoginHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/item/application/seed',
    postSandboxItemApplicationSeedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/fdx/consent/seed',
    postSandboxFdxConsentSeedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/item/set_verification_status',
    postSandboxItemSetVerificationStatusHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/user/reset_login',
    postSandboxUserResetLoginHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/bank_transfer/simulate',
    postSandboxBankTransferSimulateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/transfer/sweep/simulate',
    postSandboxTransferSweepSimulateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/transfer/simulate',
    postSandboxTransferSimulateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/transfer/refund/simulate',
    postSandboxTransferRefundSimulateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/transfer/ledger/simulate_available',
    postSandboxTransferLedgerSimulateAvailableHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/transfer/ledger/deposit/simulate',
    postSandboxTransferLedgerDepositSimulateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/transfer/ledger/withdraw/simulate',
    postSandboxTransferLedgerWithdrawSimulateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/transfer/fire_webhook',
    postSandboxTransferFireWebhookHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/transfer/test_clock/create',
    postSandboxTransferTestClockCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/transfer/test_clock/advance',
    postSandboxTransferTestClockAdvanceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/transfer/test_clock/get',
    postSandboxTransferTestClockGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/transfer/test_clock/list',
    postSandboxTransferTestClockListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/payment_profile/reset_login',
    postSandboxPaymentProfileResetLoginHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/payment/simulate',
    postSandboxPaymentSimulateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/bank_transfer/fire_webhook',
    postSandboxBankTransferFireWebhookHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/income/fire_webhook',
    postSandboxIncomeFireWebhookHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/bank_income/fire_webhook',
    postSandboxBankIncomeFireWebhookHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/cra/cashflow_updates/update',
    postSandboxCraCashflowUpdatesUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/cra/servicing/simulate',
    postSandboxCraServicingSimulateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/oauth/select_accounts',
    postSandboxOauthSelectAccountsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
