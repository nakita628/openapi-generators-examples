import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  SandboxTransactionsCreateRequestSchema,
  SandboxProcessorTokenCreateRequestSchema,
  SandboxPublicTokenCreateRequestSchema,
  SandboxItemFireWebhookRequestSchema,
  SandboxUserFireWebhookRequestSchema,
  SandboxItemApplicationSeedRequestSchema,
  SandboxFdxConsentSeedRequestSchema,
  SandboxItemResetLoginRequestSchema,
  SandboxUserResetLoginRequestSchema,
  SandboxPaymentProfileResetLoginRequestSchema,
  SandboxItemSetVerificationStatusRequestSchema,
  SandboxBankTransferSimulateRequestSchema,
  SandboxTransferSimulateRequestSchema,
  SandboxTransferRefundSimulateRequestSchema,
  SandboxTransferLedgerDepositSimulateRequestSchema,
  SandboxTransferLedgerWithdrawSimulateRequestSchema,
  SandboxTransferSweepSimulateRequestSchema,
  SandboxTransferLedgerSimulateAvailableRequestSchema,
  SandboxTransferTestClockCreateRequestSchema,
  SandboxTransferTestClockAdvanceRequestSchema,
  SandboxTransferTestClockGetRequestSchema,
  SandboxTransferTestClockListRequestSchema,
  SandboxBankTransferFireWebhookRequestSchema,
  SandboxTransferFireWebhookRequestSchema,
  SandboxIncomeFireWebhookRequestSchema,
  SandboxBankIncomeFireWebhookRequestSchema,
  SandboxCraCashflowUpdatesUpdateRequestSchema,
  SandboxCraServicingSimulateRequestSchema,
  SandboxOauthSelectAccountsRequestSchema,
  SandboxPaymentSimulateRequestSchema,
} from '../components'

export const sandboxHandler = new Hono()
  .post(
    '/sandbox/transactions/create',
    sValidator('json', SandboxTransactionsCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/processor_token/create',
    sValidator('json', SandboxProcessorTokenCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/public_token/create',
    sValidator('json', SandboxPublicTokenCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/item/fire_webhook',
    sValidator('json', SandboxItemFireWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/user/fire_webhook',
    sValidator('json', SandboxUserFireWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/item/reset_login',
    sValidator('json', SandboxItemResetLoginRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/item/application/seed',
    sValidator('json', SandboxItemApplicationSeedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/fdx/consent/seed',
    sValidator('json', SandboxFdxConsentSeedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/item/set_verification_status',
    sValidator('json', SandboxItemSetVerificationStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/user/reset_login',
    sValidator('json', SandboxUserResetLoginRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/bank_transfer/simulate',
    sValidator('json', SandboxBankTransferSimulateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/sweep/simulate',
    sValidator('json', SandboxTransferSweepSimulateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/simulate',
    sValidator('json', SandboxTransferSimulateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/refund/simulate',
    sValidator('json', SandboxTransferRefundSimulateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/ledger/simulate_available',
    sValidator('json', SandboxTransferLedgerSimulateAvailableRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/ledger/deposit/simulate',
    sValidator('json', SandboxTransferLedgerDepositSimulateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/ledger/withdraw/simulate',
    sValidator('json', SandboxTransferLedgerWithdrawSimulateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/fire_webhook',
    sValidator('json', SandboxTransferFireWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/test_clock/create',
    sValidator('json', SandboxTransferTestClockCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/test_clock/advance',
    sValidator('json', SandboxTransferTestClockAdvanceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/test_clock/get',
    sValidator('json', SandboxTransferTestClockGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/test_clock/list',
    sValidator('json', SandboxTransferTestClockListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/payment_profile/reset_login',
    sValidator('json', SandboxPaymentProfileResetLoginRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/payment/simulate',
    sValidator('json', SandboxPaymentSimulateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/bank_transfer/fire_webhook',
    sValidator('json', SandboxBankTransferFireWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/income/fire_webhook',
    sValidator('json', SandboxIncomeFireWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/bank_income/fire_webhook',
    sValidator('json', SandboxBankIncomeFireWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/cra/cashflow_updates/update',
    sValidator('json', SandboxCraCashflowUpdatesUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/cra/servicing/simulate',
    sValidator('json', SandboxCraServicingSimulateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/oauth/select_accounts',
    sValidator('json', SandboxOauthSelectAccountsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
