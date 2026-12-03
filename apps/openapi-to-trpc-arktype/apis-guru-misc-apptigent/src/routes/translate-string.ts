import { initTRPC, TRPCError } from '@trpc/server'
import { InputTranslateStringSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const TranslateStringRouter = t.router({
  postTranslateString: t.procedure
    .input(InputTranslateStringSchema)
    .output(OutputStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
