import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputGenerateHashSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const GenerateHashRouter = t.router({
  postGenerateHash: t.procedure
    .input(Schema.toStandardSchemaV1(InputGenerateHashSchema))
    .output(Schema.toStandardSchemaV1(OutputStringSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
