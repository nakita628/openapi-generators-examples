import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateApplicationRequestSchema, UpdateApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceUpdateApplicationRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceUpdateApplication: t.procedure
    .input(UpdateApplicationRequestSchema)
    .output(UpdateApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
