import { initTRPC, TRPCError } from '@trpc/server'
import { DetectCustomLabelsRequestSchema, DetectCustomLabelsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDetectCustomLabelsRouter = t.router({
  postXAmzTargetRekognitionServiceDetectCustomLabels: t.procedure
    .input(DetectCustomLabelsRequestSchema)
    .output(DetectCustomLabelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
