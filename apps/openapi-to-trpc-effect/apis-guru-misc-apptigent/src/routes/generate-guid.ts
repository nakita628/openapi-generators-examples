import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputGenerateUniqueIDSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const GenerateGuidRouter = t.router({
  postGenerateGuid: t.procedure
    .input(Schema.toStandardSchemaV1(InputGenerateUniqueIDSchema))
    .output(Schema.toStandardSchemaV1(OutputStringSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
