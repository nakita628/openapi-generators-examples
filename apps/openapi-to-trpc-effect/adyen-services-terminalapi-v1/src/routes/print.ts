import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PrintRequestSchema, PrintResponseSchema } from '../components'

const t = initTRPC.create()

export const printRouter = t.router({
  postPrint: t.procedure
    .input(Schema.toStandardSchemaV1(PrintRequestSchema))
    .output(Schema.toStandardSchemaV1(PrintResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
