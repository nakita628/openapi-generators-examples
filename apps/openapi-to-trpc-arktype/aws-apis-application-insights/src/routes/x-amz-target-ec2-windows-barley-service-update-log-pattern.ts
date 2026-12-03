import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateLogPatternRequestSchema, UpdateLogPatternResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceUpdateLogPatternRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceUpdateLogPattern: t.procedure
    .input(UpdateLogPatternRequestSchema)
    .output(UpdateLogPatternResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
