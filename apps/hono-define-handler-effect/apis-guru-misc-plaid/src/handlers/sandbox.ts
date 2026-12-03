import { Hono } from 'hono'
import {
  postSandboxBankTransferFireWebhookHandler,
  postSandboxBankTransferSimulateHandler,
  postSandboxIncomeFireWebhookHandler,
  postSandboxItemFireWebhookHandler,
  postSandboxItemResetLoginHandler,
  postSandboxItemSetVerificationStatusHandler,
  postSandboxOauthSelectAccountsHandler,
  postSandboxPaymentProfileResetLoginHandler,
  postSandboxProcessorTokenCreateHandler,
  postSandboxPublicTokenCreateHandler,
  postSandboxTransferFireWebhookHandler,
  postSandboxTransferRepaymentSimulateHandler,
  postSandboxTransferSimulateHandler,
  postSandboxTransferSweepSimulateHandler,
  postSandboxTransferTestClockAdvanceHandler,
  postSandboxTransferTestClockCreateHandler,
  postSandboxTransferTestClockGetHandler,
  postSandboxTransferTestClockListHandler,
} from '../routes'

export const sandboxHandler = new Hono()
  .post(
    '/sandbox/bank_transfer/fire_webhook',
    postSandboxBankTransferFireWebhookHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/bank_transfer/simulate',
    postSandboxBankTransferSimulateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/income/fire_webhook',
    postSandboxIncomeFireWebhookHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/item/fire_webhook',
    postSandboxItemFireWebhookHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/item/reset_login',
    postSandboxItemResetLoginHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/item/set_verification_status',
    postSandboxItemSetVerificationStatusHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/oauth/select_accounts',
    postSandboxOauthSelectAccountsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/payment_profile/reset_login',
    postSandboxPaymentProfileResetLoginHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
    '/sandbox/transfer/fire_webhook',
    postSandboxTransferFireWebhookHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/transfer/repayment/simulate',
    postSandboxTransferRepaymentSimulateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/transfer/simulate',
    postSandboxTransferSimulateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/transfer/sweep/simulate',
    postSandboxTransferSweepSimulateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/transfer/test_clock/advance',
    postSandboxTransferTestClockAdvanceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/transfer/test_clock/create',
    postSandboxTransferTestClockCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/transfer/test_clock/get',
    postSandboxTransferTestClockGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/transfer/test_clock/list',
    postSandboxTransferTestClockListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
