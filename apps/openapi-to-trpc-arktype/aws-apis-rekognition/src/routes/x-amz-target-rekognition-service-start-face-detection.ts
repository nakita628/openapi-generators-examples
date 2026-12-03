import { initTRPC, TRPCError } from '@trpc/server'
import { StartFaceDetectionRequestSchema, StartFaceDetectionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceStartFaceDetectionRouter = t.router({
  postXAmzTargetRekognitionServiceStartFaceDetection: t.procedure
    .input(StartFaceDetectionRequestSchema)
    .output(StartFaceDetectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
