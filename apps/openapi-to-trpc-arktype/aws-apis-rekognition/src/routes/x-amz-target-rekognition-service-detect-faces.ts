import { initTRPC, TRPCError } from '@trpc/server'
import { DetectFacesRequestSchema, DetectFacesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDetectFacesRouter = t.router({
  postXAmzTargetRekognitionServiceDetectFaces: t.procedure
    .input(DetectFacesRequestSchema)
    .output(DetectFacesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
