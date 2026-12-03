import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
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
    tbValidator('json', SandboxBankTransferFireWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/bank_transfer/simulate',
    tbValidator('json', SandboxBankTransferSimulateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/income/fire_webhook',
    tbValidator('json', SandboxIncomeFireWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/item/fire_webhook',
    tbValidator('json', SandboxItemFireWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/item/reset_login',
    tbValidator('json', SandboxItemResetLoginRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/item/set_verification_status',
    tbValidator('json', SandboxItemSetVerificationStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/oauth/select_accounts',
    tbValidator('json', SandboxOauthSelectAccountsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/payment_profile/reset_login',
    tbValidator('json', SandboxPaymentProfileResetLoginRequestSchema),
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
    '/sandbox/transfer/fire_webhook',
    tbValidator('json', SandboxTransferFireWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/repayment/simulate',
    tbValidator('json', SandboxTransferRepaymentSimulateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/simulate',
    tbValidator('json', SandboxTransferSimulateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/sweep/simulate',
    tbValidator('json', SandboxTransferSweepSimulateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/test_clock/advance',
    tbValidator('json', SandboxTransferTestClockAdvanceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/test_clock/create',
    tbValidator('json', SandboxTransferTestClockCreateRequestSchema),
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
