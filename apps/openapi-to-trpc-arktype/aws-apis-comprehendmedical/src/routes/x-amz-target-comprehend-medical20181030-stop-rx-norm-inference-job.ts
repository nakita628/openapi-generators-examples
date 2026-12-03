import { initTRPC, TRPCError } from '@trpc/server'
import {
  StopRxNormInferenceJobRequestSchema,
  StopRxNormInferenceJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030StopRxNormInferenceJobRouter = t.router({
  postXAmzTargetComprehendMedical20181030StopRxNormInferenceJob: t.procedure
    .input(StopRxNormInferenceJobRequestSchema)
    .output(StopRxNormInferenceJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
