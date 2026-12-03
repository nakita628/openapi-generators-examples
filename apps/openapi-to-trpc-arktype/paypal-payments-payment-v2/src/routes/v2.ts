import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  Authorization2Schema,
  Capture2Schema,
  CaptureRequestSchema,
  FindEligibleMethodsRequestSchema,
  FindEligibleMethodsResponseSchema,
  MoneySchema,
  PaymentInstruction2Schema,
  RefundSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2PaymentsAuthorizationsAuthorizationId: t.procedure
    .input(
      type({
        authorization_id: type('string')
          .and(/^[\S\s]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
      }),
    )
    .output(Authorization2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsAuthorizationsAuthorizationIdCapture: t.procedure
    .input(
      type({
        authorization_id: type('string')
          .and(/^[\S\s]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
        body: CaptureRequestSchema,
      }),
    )
    .output(Capture2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsAuthorizationsAuthorizationIdReauthorize: t.procedure
    .input(
      type({
        authorization_id: type('string')
          .and(/^[\S\s]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
        'amount?': type(MoneySchema).and(
          type('unknown').describe('The amount to reauthorize for an authorized payment.'),
        ),
      }),
    )
    .output(Authorization2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsAuthorizationsAuthorizationIdVoid: t.procedure
    .input(
      type({
        authorization_id: type('string')
          .and(/^[\S\s]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
      }),
    )
    .output(Authorization2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsCapturesCaptureId: t.procedure
    .input(
      type({
        capture_id: type('string')
          .and(/^[\S\s]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
      }),
    )
    .output(Capture2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsCapturesCaptureIdRefund: t.procedure
    .input(
      type({
        capture_id: type('string')
          .and(/^[\S\s]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
        'amount?': type(MoneySchema).and(
          type('unknown').describe(
            'The amount to refund. To refund a portion of the captured amount, specify an amount. If amount is not specified, an amount equal to <code>captured amount - previous refunds</code> is refunded. The amount must be a positive number and in the same currency as the one in which the payment was captured.',
          ),
        ),
        'custom_id?': type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
          .describe(
            'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports. The pattern is defined by an external party and supports Unicode.',
          ),
        'invoice_id?': type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
          .describe(
            'The API caller-provided external invoice ID for this order. The pattern is defined by an external party and supports Unicode.',
          ),
        'note_to_payer?': type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            "The reason for the refund. Appears in both the payer's transaction history and the emails that the payer receives. The pattern is defined by an external party and supports Unicode.",
          ),
        'payment_instruction?': type(PaymentInstruction2Schema).and(
          type('unknown').describe(
            'Any additional refund instructions to be set during refund payment processing. This object is only applicable to merchants that have been enabled for PayPal Commerce Platform for Marketplaces and Platforms capability. Please speak to your account manager if you want to use this capability.',
          ),
        ),
      }),
    )
    .output(RefundSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsFindEligibleMethods: t.procedure
    .input(FindEligibleMethodsRequestSchema)
    .output(FindEligibleMethodsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsRefundsRefundId: t.procedure
    .input(
      type({
        refund_id: type('string')
          .and(/^[\S\s]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
      }),
    )
    .output(RefundSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
