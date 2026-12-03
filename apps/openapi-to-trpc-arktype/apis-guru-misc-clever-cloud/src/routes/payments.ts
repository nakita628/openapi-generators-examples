import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PaymentProviderSchema } from '../components'

const t = initTRPC.create()

export const paymentsRouter = t.router({
  getPaymentsAssetsPayButtonTokenButtonPng: t.procedure
    .input(type({ token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentsCouponsName: t.procedure.input(type({ name: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPaymentsProviders: t.procedure.output(type(PaymentProviderSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPaymentsTokensStripe: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPaymentsBidEndStripe: t.procedure.input(type({ bid: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
