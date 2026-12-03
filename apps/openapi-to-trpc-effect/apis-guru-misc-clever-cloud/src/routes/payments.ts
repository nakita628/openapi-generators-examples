import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PaymentProviderSchema } from '../components'

const t = initTRPC.create()

export const paymentsRouter = t.router({
  getPaymentsAssetsPayButtonTokenButtonPng: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentsCouponsName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentsProviders: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(PaymentProviderSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentsTokensStripe: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPaymentsBidEndStripe: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bid: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
