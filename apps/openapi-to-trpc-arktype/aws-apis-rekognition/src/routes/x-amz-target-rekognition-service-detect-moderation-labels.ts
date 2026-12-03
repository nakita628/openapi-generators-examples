import { initTRPC, TRPCError } from '@trpc/server'
import {
  DetectModerationLabelsRequestSchema,
  DetectModerationLabelsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDetectModerationLabelsRouter = t.router({
  postXAmzTargetRekognitionServiceDetectModerationLabels: t.procedure
    .input(DetectModerationLabelsRequestSchema)
    .output(DetectModerationLabelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
