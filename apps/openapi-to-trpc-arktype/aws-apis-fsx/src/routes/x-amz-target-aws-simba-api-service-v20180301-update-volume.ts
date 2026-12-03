import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateVolumeRequestSchema, UpdateVolumeResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301UpdateVolumeRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301UpdateVolume: t.procedure
    .input(UpdateVolumeRequestSchema)
    .output(UpdateVolumeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
