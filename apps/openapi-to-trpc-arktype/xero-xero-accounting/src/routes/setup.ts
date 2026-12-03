import { initTRPC, TRPCError } from '@trpc/server'
import { ImportSummaryObjectSchema, SetupSchema } from '../components'

const t = initTRPC.create()

export const SetupRouter = t.router({
  postSetup: t.procedure
    .input(SetupSchema)
    .output(ImportSummaryObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
