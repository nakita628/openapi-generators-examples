import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CancelPaymentRequestSchema,
  CancelPaymentResponseSchema,
  ConfirmPaymentRequestSchema,
  ConfirmPaymentResponseSchema,
  IdealPaymentDetailsRequestSchema,
  PaymentDetailsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const paymentsRouter = t.router({
  postPaymentsCancel: t.procedure
    .input(Schema.toStandardSchemaV1(CancelPaymentRequestSchema))
    .output(Schema.toStandardSchemaV1(CancelPaymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsConfirm: t.procedure
    .input(Schema.toStandardSchemaV1(ConfirmPaymentRequestSchema))
    .output(Schema.toStandardSchemaV1(ConfirmPaymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsDetails: t.procedure
    .input(Schema.toStandardSchemaV1(IdealPaymentDetailsRequestSchema))
    .output(Schema.toStandardSchemaV1(PaymentDetailsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
