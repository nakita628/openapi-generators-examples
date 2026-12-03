import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  SandboxBankTransferFireWebhookRequestSchema,
  SandboxBankTransferSimulateRequestSchema,
  SandboxIncomeFireWebhookRequestSchema,
  SandboxItemFireWebhookRequestSchema,
  SandboxItemResetLoginRequestSchema,
  SandboxItemSetVerificationStatusRequestSchema,
  SandboxOauthSelectAccountsRequestSchema,
  SandboxPaymentProfileResetLoginRequestSchema,
  SandboxProcessorTokenCreateRequestSchema,
  SandboxPublicTokenCreateRequestSchema,
  SandboxTransferFireWebhookRequestSchema,
  SandboxTransferRepaymentSimulateRequestSchema,
  SandboxTransferSimulateRequestSchema,
  SandboxTransferSweepSimulateRequestSchema,
  SandboxTransferTestClockAdvanceRequestSchema,
  SandboxTransferTestClockCreateRequestSchema,
  SandboxTransferTestClockGetRequestSchema,
  SandboxTransferTestClockListRequestSchema,
} from '../components'

export const sandboxHandler = new Hono()
  .post(
    '/sandbox/bank_transfer/fire_webhook',
    sValidator('json', SandboxBankTransferFireWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/bank_transfer/simulate',
    sValidator('json', SandboxBankTransferSimulateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/income/fire_webhook',
    sValidator('json', SandboxIncomeFireWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/item/fire_webhook',
    sValidator('json', SandboxItemFireWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/item/reset_login',
    sValidator('json', SandboxItemResetLoginRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/item/set_verification_status',
    sValidator('json', SandboxItemSetVerificationStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/oauth/select_accounts',
    sValidator('json', SandboxOauthSelectAccountsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/payment_profile/reset_login',
    sValidator('json', SandboxPaymentProfileResetLoginRequestSchema),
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
    '/sandbox/transfer/fire_webhook',
    sValidator('json', SandboxTransferFireWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/repayment/simulate',
    sValidator('json', SandboxTransferRepaymentSimulateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/simulate',
    sValidator('json', SandboxTransferSimulateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/sweep/simulate',
    sValidator('json', SandboxTransferSweepSimulateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/test_clock/advance',
    sValidator('json', SandboxTransferTestClockAdvanceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/test_clock/create',
    sValidator('json', SandboxTransferTestClockCreateRequestSchema),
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
