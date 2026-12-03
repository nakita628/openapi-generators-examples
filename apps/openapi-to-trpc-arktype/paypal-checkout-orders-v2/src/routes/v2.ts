import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  OrderAuthorizeResponseSchema,
  OrderConfirmApplicationContextSchema,
  OrderRequestSchema,
  OrderSchema,
  OrderTrackerRequestSchema,
  OrderUpdateCallbackRequestSchema,
  OrderUpdateCallbackResponseSchema,
  PatchRequestSchema,
  PaymentSourceSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  postV2CheckoutOrders: t.procedure
    .input(OrderRequestSchema)
    .output(OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CheckoutOrdersId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[A-Z0-9]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        'fields?': type('string')
          .and(/^[a-z_]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
      }),
    )
    .output(OrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2CheckoutOrdersId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[A-Z0-9]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        body: PatchRequestSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CheckoutOrdersIdConfirmPaymentSource: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[A-Z0-9]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        payment_source: PaymentSourceSchema,
        'application_context?': OrderConfirmApplicationContextSchema,
      }),
    )
    .output(OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CheckoutOrdersIdAuthorize: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[A-Z0-9]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        'payment_source?': type(PaymentSourceSchema).and(
          type('unknown').describe(
            'The source of payment for the order, which can be a token or a card. Use this object only if you have not redirected the user after order creation to approve the payment. In such cases, the user-selected payment method in the PayPal flow is implicitly used.',
          ),
        ),
      }),
    )
    .output(OrderAuthorizeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CheckoutOrdersIdCapture: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[A-Z0-9]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        'payment_source?': type(PaymentSourceSchema).and('unknown'),
      }),
    )
    .output(OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CheckoutOrdersIdTrack: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[A-Z0-9]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        body: OrderTrackerRequestSchema,
      }),
    )
    .output(OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2CheckoutOrdersIdTrackersTrackerId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[A-Z0-9]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        tracker_id: type('string')
          .and(/^[A-Z0-9]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        body: PatchRequestSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CheckoutOrdersOrderUpdateCallback: t.procedure
    .input(OrderUpdateCallbackRequestSchema)
    .output(OrderUpdateCallbackResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
