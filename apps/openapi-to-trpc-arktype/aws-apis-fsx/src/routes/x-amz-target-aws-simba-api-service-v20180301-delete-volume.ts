import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteVolumeRequestSchema, DeleteVolumeResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DeleteVolumeRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DeleteVolume: t.procedure
    .input(DeleteVolumeRequestSchema)
    .output(DeleteVolumeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
