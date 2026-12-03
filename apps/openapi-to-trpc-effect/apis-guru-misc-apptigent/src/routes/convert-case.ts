import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputCaseConversionSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const ConvertCaseRouter = t.router({
  postConvertCase: t.procedure
    .input(Schema.toStandardSchemaV1(InputCaseConversionSchema))
    .output(Schema.toStandardSchemaV1(OutputStringSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
