import { initTRPC, TRPCError } from '@trpc/server'
import { DetectLabelsRequestSchema, DetectLabelsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDetectLabelsRouter = t.router({
  postXAmzTargetRekognitionServiceDetectLabels: t.procedure
    .input(DetectLabelsRequestSchema)
    .output(DetectLabelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
