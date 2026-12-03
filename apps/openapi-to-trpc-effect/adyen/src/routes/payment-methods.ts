import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BalanceCheckRequestSchema,
  BalanceCheckResponseSchema,
  PaymentMethodsRequestSchema,
  PaymentMethodsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const paymentMethodsRouter = t.router({
  postPaymentMethods: t.procedure
    .input(Schema.toStandardSchemaV1(PaymentMethodsRequestSchema))
    .output(Schema.toStandardSchemaV1(PaymentMethodsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentMethodsBalance: t.procedure
    .input(Schema.toStandardSchemaV1(BalanceCheckRequestSchema))
    .output(Schema.toStandardSchemaV1(BalanceCheckResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
