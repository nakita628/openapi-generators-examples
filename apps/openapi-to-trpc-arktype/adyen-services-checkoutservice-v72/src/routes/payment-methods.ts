import { initTRPC, TRPCError } from '@trpc/server'
import {
  BalanceCheckRequestSchema,
  BalanceCheckResponseSchema,
  PaymentMethodsRequestSchema,
  PaymentMethodsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const paymentMethodsRouter = t.router({
  postPaymentMethods: t.procedure
    .input(PaymentMethodsRequestSchema)
    .output(PaymentMethodsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentMethodsBalance: t.procedure
    .input(BalanceCheckRequestSchema)
    .output(BalanceCheckResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
