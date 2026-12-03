import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputReplaceStringSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const ReplaceStringRouter = t.router({
  postReplaceString: t.procedure
    .input(Schema.toStandardSchemaV1(InputReplaceStringSchema))
    .output(Schema.toStandardSchemaV1(OutputStringSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
