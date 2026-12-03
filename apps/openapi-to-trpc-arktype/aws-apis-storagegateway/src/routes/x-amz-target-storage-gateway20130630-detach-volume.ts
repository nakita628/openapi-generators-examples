import { initTRPC, TRPCError } from '@trpc/server'
import { DetachVolumeInputSchema, DetachVolumeOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DetachVolumeRouter = t.router({
  postXAmzTargetStorageGateway20130630DetachVolume: t.procedure
    .input(DetachVolumeInputSchema)
    .output(DetachVolumeOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
