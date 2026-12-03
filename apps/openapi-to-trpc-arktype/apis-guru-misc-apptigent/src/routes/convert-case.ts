import { initTRPC, TRPCError } from '@trpc/server'
import { InputCaseConversionSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const ConvertCaseRouter = t.router({
  postConvertCase: t.procedure
    .input(InputCaseConversionSchema)
    .output(OutputStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
