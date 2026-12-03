import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EmptySchema } from '../components'

const t = initTRPC.create()

export const transactionRouter = t.router({
  postTransaction: t.procedure.output(Schema.toStandardSchemaV1(EmptySchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  optionsTransaction: t.procedure.output(Schema.toStandardSchemaV1(EmptySchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTransactionHash: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String })))
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsTransactionHash: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String })))
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransactionHashReceipt: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String })))
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsTransactionHashReceipt: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String })))
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
