import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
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
    tbValidator('json', SandboxTransactionsCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/processor_token/create',
    tbValidator('json', SandboxProcessorTokenCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/public_token/create',
    tbValidator('json', SandboxPublicTokenCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/item/fire_webhook',
    tbValidator('json', SandboxItemFireWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/user/fire_webhook',
    tbValidator('json', SandboxUserFireWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/item/reset_login',
    tbValidator('json', SandboxItemResetLoginRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/item/application/seed',
    tbValidator('json', SandboxItemApplicationSeedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/fdx/consent/seed',
    tbValidator('json', SandboxFdxConsentSeedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/item/set_verification_status',
    tbValidator('json', SandboxItemSetVerificationStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/user/reset_login',
    tbValidator('json', SandboxUserResetLoginRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/bank_transfer/simulate',
    tbValidator('json', SandboxBankTransferSimulateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/sweep/simulate',
    tbValidator('json', SandboxTransferSweepSimulateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/simulate',
    tbValidator('json', SandboxTransferSimulateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/refund/simulate',
    tbValidator('json', SandboxTransferRefundSimulateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/ledger/simulate_available',
    tbValidator('json', SandboxTransferLedgerSimulateAvailableRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/ledger/deposit/simulate',
    tbValidator('json', SandboxTransferLedgerDepositSimulateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/ledger/withdraw/simulate',
    tbValidator('json', SandboxTransferLedgerWithdrawSimulateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/fire_webhook',
    tbValidator('json', SandboxTransferFireWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/test_clock/create',
    tbValidator('json', SandboxTransferTestClockCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/test_clock/advance',
    tbValidator('json', SandboxTransferTestClockAdvanceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/test_clock/get',
    tbValidator('json', SandboxTransferTestClockGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/test_clock/list',
    tbValidator('json', SandboxTransferTestClockListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/payment_profile/reset_login',
    tbValidator('json', SandboxPaymentProfileResetLoginRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/payment/simulate',
    tbValidator('json', SandboxPaymentSimulateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/bank_transfer/fire_webhook',
    tbValidator('json', SandboxBankTransferFireWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/income/fire_webhook',
    tbValidator('json', SandboxIncomeFireWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/bank_income/fire_webhook',
    tbValidator('json', SandboxBankIncomeFireWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/cra/cashflow_updates/update',
    tbValidator('json', SandboxCraCashflowUpdatesUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/cra/servicing/simulate',
    tbValidator('json', SandboxCraServicingSimulateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/oauth/select_accounts',
    tbValidator('json', SandboxOauthSelectAccountsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
