import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EmptySchema } from '../components'

const t = initTRPC.create()

export const keyRouter = t.router({
  getKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKey: t.procedure.output(Schema.toStandardSchemaV1(EmptySchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  optionsKey: t.procedure.output(Schema.toStandardSchemaV1(EmptySchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteKeyKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })))
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsKeyKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })))
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
