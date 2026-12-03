import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateVolumeRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218UpdateVolumeRouter = t.router({
  postXAmzTargetOpsWorks20130218UpdateVolume: t.procedure
    .input(UpdateVolumeRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
