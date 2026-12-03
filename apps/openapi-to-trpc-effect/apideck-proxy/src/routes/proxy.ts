import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const proxyRouter = t.router({
  getProxy: t.procedure.output(Schema.toStandardSchemaV1(Schema.Unknown)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putProxy: t.procedure.output(Schema.toStandardSchemaV1(Schema.Unknown)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postProxy: t.procedure.output(Schema.toStandardSchemaV1(Schema.Unknown)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteProxy: t.procedure.output(Schema.toStandardSchemaV1(Schema.Unknown)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  optionsProxy: t.procedure.output(Schema.toStandardSchemaV1(Schema.Unknown)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchProxy: t.procedure.output(Schema.toStandardSchemaV1(Schema.Unknown)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
