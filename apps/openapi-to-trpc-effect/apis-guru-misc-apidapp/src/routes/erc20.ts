import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EmptySchema } from '../components'

const t = initTRPC.create()

export const erc20Router = t.router({
  getErc20: t.procedure.output(Schema.toStandardSchemaV1(EmptySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postErc20: t.procedure.output(Schema.toStandardSchemaV1(EmptySchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  optionsErc20: t.procedure.output(Schema.toStandardSchemaV1(EmptySchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getErc20Address: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })))
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postErc20Address: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })))
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsErc20Address: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })))
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
