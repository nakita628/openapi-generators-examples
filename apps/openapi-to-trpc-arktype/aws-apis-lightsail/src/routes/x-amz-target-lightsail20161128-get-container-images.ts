import { initTRPC, TRPCError } from '@trpc/server'
import { GetContainerImagesRequestSchema, GetContainerImagesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetContainerImagesRouter = t.router({
  postXAmzTargetLightsail20161128GetContainerImages: t.procedure
    .input(GetContainerImagesRequestSchema)
    .output(GetContainerImagesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
