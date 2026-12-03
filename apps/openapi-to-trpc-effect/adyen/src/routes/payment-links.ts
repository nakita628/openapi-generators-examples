import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PaymentLinkRequestSchema, PaymentLinkResponseSchema } from '../components'

const t = initTRPC.create()

export const paymentLinksRouter = t.router({
  postPaymentLinks: t.procedure
    .input(Schema.toStandardSchemaV1(PaymentLinkRequestSchema))
    .output(Schema.toStandardSchemaV1(PaymentLinkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentLinksLinkId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ linkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(PaymentLinkResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPaymentLinksLinkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          linkId: Schema.String,
          status: Schema.Literal('expired').annotate({
            description: 'Status of the payment link. Possible values:\n* **expired**',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentLinkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
