import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EmptySchema } from '../components'

const t = initTRPC.create()

export const blockRouter = t.router({
  getBlock: t.procedure.output(Schema.toStandardSchemaV1(EmptySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  optionsBlock: t.procedure.output(Schema.toStandardSchemaV1(EmptySchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBlockId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsBlockId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlockIdTransaction: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsBlockIdTransaction: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlockIdTransactionIndex: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ index: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsBlockIdTransactionIndex: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, index: Schema.String })))
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
