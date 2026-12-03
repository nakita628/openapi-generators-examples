import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PaymentInstrumentGroupInfoSchema,
  PaymentInstrumentGroupSchema,
  TransactionRulesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const paymentInstrumentGroupsRouter = t.router({
  postPaymentInstrumentGroups: t.procedure
    .input(Schema.toStandardSchemaV1(PaymentInstrumentGroupInfoSchema))
    .output(Schema.toStandardSchemaV1(PaymentInstrumentGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentInstrumentGroupsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(PaymentInstrumentGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentInstrumentGroupsIdTransactionRules: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransactionRulesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
