import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CancelOrderOutputSchema,
  CreateOrderOutputSchema,
  GetOrderOutputSchema,
  LineItemRequestSchema,
} from '../components'

const t = initTRPC.create()

export const ordersRouter = t.router({
  postOrdersOrderIdCancel: t.procedure
    .input(
      type({
        OrderId: type('string')
          .and(/oo-[a-f0-9]{17}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    )
    .output(CancelOrderOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrders: t.procedure
    .input(
      type({
        OutpostIdentifier: type('string')
          .and(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters'))
          .describe(' The ID or the Amazon Resource Name (ARN) of the Outpost. '),
        LineItems: type(type(LineItemRequestSchema).array())
          .and(type('1 <= unknown[] <= 20'))
          .describe('The line items that make up the order.'),
        PaymentOption: type("'ALL_UPFRONT' | 'NO_UPFRONT' | 'PARTIAL_UPFRONT'").describe(
          'The payment option.',
        ),
        'PaymentTerm?': type("'THREE_YEARS' | 'ONE_YEAR'").describe('The payment terms.'),
      }),
    )
    .output(CreateOrderOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrdersOrderId: t.procedure
    .input(
      type({
        OrderId: type('string')
          .and(/oo-[a-f0-9]{17}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    )
    .output(GetOrderOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
