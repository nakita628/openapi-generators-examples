import { initTRPC, TRPCError } from '@trpc/server'
import { AssignVolumeRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218AssignVolumeRouter = t.router({
  postXAmzTargetOpsWorks20130218AssignVolume: t.procedure
    .input(AssignVolumeRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
