import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PaymentLinkRequestSchema, PaymentLinkResponseSchema } from '../components'

const t = initTRPC.create()

export const paymentLinksRouter = t.router({
  postPaymentLinks: t.procedure
    .input(PaymentLinkRequestSchema)
    .output(PaymentLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentLinksLinkId: t.procedure
    .input(type({ linkId: 'string' }))
    .output(PaymentLinkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPaymentLinksLinkId: t.procedure
    .input(
      type({
        linkId: 'string',
        status: type("'expired'").describe(
          'Status of the payment link. Possible values:\n* **expired**',
        ),
      }),
    )
    .output(PaymentLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
