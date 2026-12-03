import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListSNOMEDCTInferenceJobsRequestSchema,
  ListSNOMEDCTInferenceJobsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030ListSNOMEDCTInferenceJobsRouter = t.router({
  postXAmzTargetComprehendMedical20181030ListSNOMEDCTInferenceJobs: t.procedure
    .input(ListSNOMEDCTInferenceJobsRequestSchema)
    .output(ListSNOMEDCTInferenceJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
