import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputConvertWeightSchema, OutputNumberSchema } from '../components'

const t = initTRPC.create()

export const ConvertWeightRouter = t.router({
  postConvertWeight: t.procedure
    .input(Schema.toStandardSchemaV1(InputConvertWeightSchema))
    .output(Schema.toStandardSchemaV1(OutputNumberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
