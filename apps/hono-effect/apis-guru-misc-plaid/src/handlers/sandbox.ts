import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
    sValidator('json', Schema.toStandardSchemaV1(SandboxBankTransferFireWebhookRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/bank_transfer/simulate',
    sValidator('json', Schema.toStandardSchemaV1(SandboxBankTransferSimulateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/income/fire_webhook',
    sValidator('json', Schema.toStandardSchemaV1(SandboxIncomeFireWebhookRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/item/fire_webhook',
    sValidator('json', Schema.toStandardSchemaV1(SandboxItemFireWebhookRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/item/reset_login',
    sValidator('json', Schema.toStandardSchemaV1(SandboxItemResetLoginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/item/set_verification_status',
    sValidator('json', Schema.toStandardSchemaV1(SandboxItemSetVerificationStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/oauth/select_accounts',
    sValidator('json', Schema.toStandardSchemaV1(SandboxOauthSelectAccountsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/payment_profile/reset_login',
    sValidator('json', Schema.toStandardSchemaV1(SandboxPaymentProfileResetLoginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/processor_token/create',
    sValidator('json', Schema.toStandardSchemaV1(SandboxProcessorTokenCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/public_token/create',
    sValidator('json', Schema.toStandardSchemaV1(SandboxPublicTokenCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/fire_webhook',
    sValidator('json', Schema.toStandardSchemaV1(SandboxTransferFireWebhookRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/repayment/simulate',
    sValidator('json', Schema.toStandardSchemaV1(SandboxTransferRepaymentSimulateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/simulate',
    sValidator('json', Schema.toStandardSchemaV1(SandboxTransferSimulateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/sweep/simulate',
    sValidator('json', Schema.toStandardSchemaV1(SandboxTransferSweepSimulateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/test_clock/advance',
    sValidator('json', Schema.toStandardSchemaV1(SandboxTransferTestClockAdvanceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/test_clock/create',
    sValidator('json', Schema.toStandardSchemaV1(SandboxTransferTestClockCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/test_clock/get',
    sValidator('json', Schema.toStandardSchemaV1(SandboxTransferTestClockGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/transfer/test_clock/list',
    sValidator('json', Schema.toStandardSchemaV1(SandboxTransferTestClockListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
