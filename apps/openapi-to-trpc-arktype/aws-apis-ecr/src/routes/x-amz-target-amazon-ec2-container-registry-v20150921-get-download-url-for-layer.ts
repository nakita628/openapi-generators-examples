import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetDownloadUrlForLayerRequestSchema,
  GetDownloadUrlForLayerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921GetDownloadUrlForLayerRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921GetDownloadUrlForLayer: t.procedure
    .input(GetDownloadUrlForLayerRequestSchema)
    .output(GetDownloadUrlForLayerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
