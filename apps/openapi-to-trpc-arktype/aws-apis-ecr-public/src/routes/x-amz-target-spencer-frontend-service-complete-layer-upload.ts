import { initTRPC, TRPCError } from '@trpc/server'
import { CompleteLayerUploadRequestSchema, CompleteLayerUploadResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSpencerFrontendServiceCompleteLayerUploadRouter = t.router({
  postXAmzTargetSpencerFrontendServiceCompleteLayerUpload: t.procedure
    .input(CompleteLayerUploadRequestSchema)
    .output(CompleteLayerUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
